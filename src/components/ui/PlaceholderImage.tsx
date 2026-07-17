import React from 'react';

type PlaceholderVariant = 'hero' | 'portrait' | 'landscape' | 'abstract' | 'texture';

interface PlaceholderImageProps {
  className?: string;
  variant?: PlaceholderVariant;
  alt: string;
}

const gradientStyles: Record<PlaceholderVariant, React.CSSProperties> = {
  hero: {
    background: `
      linear-gradient(135deg, 
        #002F3C 0%, 
        #003F50 25%, 
        #1a5a6a 50%, 
        #DDAA88 85%, 
        #C88F6A 100%
      )
    `,
  },
  portrait: {
    background: `
      linear-gradient(180deg, 
        #E8D8CD 0%, 
        #F0E6DC 30%, 
        #F6F1EA 65%, 
        #FFFDF9 100%
      )
    `,
  },
  landscape: {
    background: `
      linear-gradient(90deg, 
        #F6F1EA 0%, 
        #E8D8CD 25%, 
        #DDAA88 55%, 
        #C88F6A 75%, 
        #E8D8CD 100%
      )
    `,
  },
  abstract: {
    background: `
      radial-gradient(ellipse at 30% 20%, #DDAA88 0%, transparent 50%),
      radial-gradient(ellipse at 70% 60%, #C88F6A 0%, transparent 45%),
      radial-gradient(ellipse at 50% 90%, #003F50 0%, transparent 55%),
      radial-gradient(ellipse at 90% 10%, #E8D8CD 0%, transparent 40%),
      linear-gradient(160deg, #F6F1EA 0%, #E8D8CD 100%)
    `,
  },
  texture: {
    background: `
      repeating-conic-gradient(
        #E8D8CD 0% 25%, 
        #F0E6DC 0% 50%
      ) 0 0 / 4px 4px,
      repeating-conic-gradient(
        #DDD2C4 0% 25%, 
        #E8D8CD 0% 50%
      ) 2px 2px / 4px 4px,
      linear-gradient(145deg, #F6F1EA, #E8D8CD, #DDAA88)
    `,
  },
};

const PlaceholderImage: React.FC<PlaceholderImageProps> = ({
  className = '',
  variant = 'landscape',
  alt,
}) => {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={gradientStyles[variant]}
      role="img"
      aria-label={alt}
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(0,63,80,0.15) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(0,63,80,0.1) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(221,170,136,0.08) 0%, transparent 60%)
          `,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(
              45deg,
              transparent 0%,
              rgba(221,170,136,0.06) 25%,
              transparent 50%,
              rgba(0,63,80,0.06) 75%,
              transparent 100%
            )
          `,
          backgroundSize: '200% 200%',
        }}
      />
    </div>
  );
};

export default PlaceholderImage;
