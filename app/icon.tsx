import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0e1014',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 56,
            height: 56,
            borderRadius: '50%',
            backgroundImage:
              'linear-gradient(135deg, #e8b04a 0%, #f06b5f 50%, #7ab8ff 100%)',
            boxShadow: 'inset 0 0 0 8px #0e1014',
          }}
        />
      </div>
    ),
    { ...size },
  );
}
