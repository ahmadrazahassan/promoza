import { ImageResponse } from 'next/og';

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element (transparent background)
      <div
        style={{
          background: 'transparent',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <ellipse cx="9" cy="12" rx="4.5" ry="7.5" fill="#1c1d21" fillOpacity="0.9" />
          <ellipse cx="15" cy="12" rx="4.5" ry="7.5" fill="#1c1d21" fillOpacity="0.35" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
