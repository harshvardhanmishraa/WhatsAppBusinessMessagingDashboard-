import { createClient } from "../supabase/client";

const supabase = createClient();

const WHATSAPP_API_URL = `https://graph.facebook.com/v22.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;

const WHATSAPP_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;

export default async function sendAndStoreMessage({ message, leadId }) {
  try {
    const response = await fetch(WHATSAPP_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: message.to_number,
        type: "text",
        text: { body: message.msg },
      }),
    });

    const result = await response.json();
    console.log(result);

    if (!response.ok) {
      console.error("WhatsApp API error:", result);
      return { success: false, error: result.error?.message || "Failed to send WhatsApp message" };
    }

    const messageId = result.messages?.[0]?.id || null;

    const { data, error } = await supabase.from("chats").insert([
      {
        lead_id: leadId,
        message_id: messageId,
        direction: "sent",
        wp_type: "text",
        message_text: message.msg,
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      console.error("Error storing sent message:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("sendAndStoreWhatsAppMessage error:", error);
    return { success: false, error };
  }
}
