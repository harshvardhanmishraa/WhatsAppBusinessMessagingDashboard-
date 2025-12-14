'use client';
import { useState } from 'react';

// Helper for formatting timestamps
const formatMessageTimestamp = (timestamp) => {
  if (!timestamp) return '...';
  const messageDate = new Date(timestamp);
  const now = new Date();
  const isToday =
    messageDate.getDate() === now.getDate() &&
    messageDate.getMonth() === now.getMonth() &&
    messageDate.getFullYear() === now.getFullYear();
  return isToday
    ? messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : messageDate.toLocaleDateString();
};

const ReceivedChatBubble = ({ message }) => {
  const [open, setOpen] = useState(false);
  const toggleDropdown = () => setOpen(!open);

  // Render different media/message types
  const renderMedia = () => {
    switch (message.wp_type) {
      case 'image':
        return message.media_url ? (
          <img
            src={message.media_url}
            alt={message.caption || 'Image'}
            className="max-w-xs rounded-lg"
            loading="lazy"
          />
        ) : (
          <div className="text-red-500">Failed to load image</div>
        );
      case 'video':
        return message.media_url ? (
          <video controls className="max-w-xs rounded-lg">
            <source src={message.media_url} type={message.mime_type || 'video/mp4'} />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="text-red-500">Failed to load video</div>
        );
      case 'audio':
        return message.media_url ? (
          <audio controls>
            <source src={message.media_url} type={message.mime_type || 'audio/mpeg'} />
            Your browser does not support the audio element.
          </audio>
        ) : (
          <div className="text-red-500">Failed to load audio</div>
        );
      case 'document':
        return message.media_url ? (
          <a
            href={message.media_url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600 hover:text-blue-800 flex items-center"
          >
            {message.filename || message.caption || 'View Document'}
          </a>
        ) : (
          <div className="text-red-500">Failed to load document</div>
        );
      case 'sticker':
        return message.media_url ? (
          <img
            src={message.media_url}
            alt="Sticker"
            className="max-w-xs rounded-lg"
            loading="lazy"
          />
        ) : (
          <div className="text-red-500">Failed to load sticker</div>
        );
      case 'interactive':
        // Fallback for interactive message types
        if (message.interactive?.type === 'button_reply') {
          return (
            <p className="italic text-sm text-gray-400">
              <span className="font-semibold">Button Reply:</span> {message.interactive.title || '[Button]'}
            </p>
          );
        } else if (message.interactive?.type === 'list_reply') {
          return (
            <p className="italic text-sm text-gray-400">
              <span className="font-semibold">List Reply:</span> {message.interactive.title || '[List Option]'}
            </p>
          );
        } else if (message.interactive?.type === 'product') {
          return (
            <p className="italic text-sm text-gray-400">
              <span className="font-semibold">Product:</span> {message.interactive.product_title || '[Product]'}<br />
              {message.interactive.description || ''}
            </p>
          );
        }
        // Generic fallback for other/unknown interactive types
        return (
          <p className="italic text-sm text-gray-400">
            Interactive message received
          </p>
        );
      default:
        // Any other or unsupported types
        return <p>{message.message_text || '[Unsupported message type]'}</p>;
    }
  };

  return (
    <div className="flex items-start gap-2.5 w-full relative">
      <div className="flex flex-col w-full max-w-[320px] leading-1.5 p-4 border-gray-200 bg-zinc-800 rounded-e-xl rounded-es-xl">
        {/* Conditional render based on type */}
        {message.wp_type === 'text' ? (
          <p className="text-sm font-normal pb-2.5 text-gray-900 dark:text-white">
            {message.message_text}
          </p>
        ) : (
          renderMedia()
        )}
        <div className="flex justify-end">
          <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
            {formatMessageTimestamp(message.created_at)}
          </span>
        </div>
      </div>
      {/* Dropdown with copy/delete actions, uncomment if needed */}
      {/* ... existing dropdown code ... */}
    </div>
  );
};

export default ReceivedChatBubble;
