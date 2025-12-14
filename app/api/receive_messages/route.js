import { createClient } from "@supabase/supabase-js";

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',         
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');
  const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log("Done")
    return new Response(challenge, {
      status: 200,
      headers: CORS_HEADERS,
    });
  } else {
    console.log("error")
    return new Response('Forbidden', {
      status: 403,
      headers: CORS_HEADERS,
    });
  }
}

export async function POST(request) {
  const body = await request.json();
  if (body.object === 'whatsapp_business_account') {
    const entry = body.entry?.[0];
    const changes = entry?.changes[0];
    const value = changes?.value;
    const messages = value?.messages;
    if (messages && messages.length > 0) {
      const message = messages[0];
      const from = message.from;
      let { data: lead, error: getLeadError } = await supabase
        .from('leads')
        .select('id')
        .eq('number', from)
        .maybeSingle();

        if (!lead) {
        const { data: newLead, error: insertLeadError } = await supabase
          .from('leads')
          .insert([{ name: null, number: from }])
          .select('id')
          .single();

        if (insertLeadError) {
          if (insertLeadError.code === '23505') {
            const { data: conflictLead } = await supabase
              .from('leads')
              .select('id')
              .eq('number', from)
              .maybeSingle();
            lead = conflictLead;
          } else {
            console.error('Error inserting lead:', insertLeadError);
            return new Response('Lead creation failed', { status: 500, headers: CORS_HEADERS });
          }
        } else {
          lead = newLead;
        }
      }
      if (lead && lead.id) {
        await saveChatMessage(lead.id, message);
      } else {
        console.error("Failed to get lead id for incoming message.");
      }

    }
  }

  return new Response('EVENT_RECEIVED', {
    status: 200,
    headers: CORS_HEADERS,
  });
}



async function saveChatMessage(lead_id, message) {
  const wp_type = message.type;

  let chatRow = {
    lead_id,
    message_id: message.id,
    direction: 'received',
    wp_type,
    created_at: new Date().toISOString()
  };

  if (['image', 'video', 'audio', 'document', 'sticker'].includes(wp_type)) {
    const mediaObj = message[wp_type];
    chatRow.media_id = mediaObj?.id ?? null;
    chatRow.media_type = wp_type;
    chatRow.media_sha256 = mediaObj?.sha256 ?? null;
    chatRow.mime_type = mediaObj?.mime_type ?? null;
    chatRow.caption = mediaObj?.caption ?? null;

    if (chatRow.media_id) {
      const resp = await fetch(
        `https://graph.facebook.com/v19.0/${chatRow.media_id}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          },
        }
      );
      const json = await resp.json();
      chatRow.media_url = json.url ?? null;
    }
  } else if (wp_type === 'text') {
    chatRow.message_text = message.text.body;
  } 

  const { data, error } = await supabase.from('chats').insert([chatRow]);
  if (error) console.error('Error saving chat message:', error);
  return data;
}





