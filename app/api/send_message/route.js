import sendAndStoreMessage from "@/utils/whatsapp/send_message";
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const leadId = searchParams.get('leadId');
  const to_number = searchParams.get('to_number');
  const msg = searchParams.get('msg');

  if (!leadId || !to_number || !msg) {
    return new Response(JSON.stringify({ error: 'Missing required query parameters' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const result = await sendAndStoreMessage({
    message: {
      to_number,
      msg,
    },
    leadId,
  });
  if (result.success === false) {
    return new Response(JSON.stringify({ error: result.error?.message || result }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ message: 'Message sent and stored', data: result.data }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
