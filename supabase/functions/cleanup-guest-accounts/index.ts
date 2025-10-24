import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Create Supabase admin client
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    console.log('Starting guest account cleanup...');

    // Calculate the date 7 days ago
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    // Get guest users older than 7 days
    const { data: { users }, error: listError } = await supabaseAdmin.auth.admin.listUsers();
    
    if (listError) {
      console.error('Error listing users:', listError);
      throw listError;
    }

    let deletedCount = 0;
    const guestUsers = users.filter(user => {
      const isGuest = user.user_metadata?.is_guest === true;
      const createdAt = new Date(user.created_at);
      return isGuest && createdAt < sevenDaysAgo;
    });

    console.log(`Found ${guestUsers.length} guest accounts older than 7 days`);

    // Delete old guest accounts
    for (const user of guestUsers) {
      const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(user.id);
      
      if (deleteError) {
        console.error(`Error deleting user ${user.id}:`, deleteError);
      } else {
        deletedCount++;
        console.log(`Deleted guest account: ${user.id} (created: ${user.created_at})`);
      }
    }

    console.log(`Cleanup complete. Deleted ${deletedCount} guest accounts.`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        deletedCount,
        message: `Successfully deleted ${deletedCount} guest accounts older than 7 days`
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );

  } catch (error) {
    console.error('Error in cleanup-guest-accounts function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        success: false 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    );
  }
});
