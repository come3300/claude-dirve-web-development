interface FolderIconProps {
  size?: number;
  className?: string;
}

export default function FolderIcon({ size = 64, className }: FolderIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-label="フォルダーアイコン"
    >
      <defs>
        {/* メインフォルダーのグラデーション */}
        <linearGradient id="folderGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7dc8e8" />
          <stop offset="100%" stopColor="#4a9cc8" />
        </linearGradient>
        
        {/* タブ部分のグラデーション */}
        <linearGradient id="tabGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#91d3ed" />
          <stop offset="100%" stopColor="#5ba5cc" />
        </linearGradient>
        
        {/* ドロップシャドウ */}
        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.2" />
        </filter>
      </defs>
      
      {/* メインフォルダー本体 */}
      <path
        d="M8 18 C8 15 10 13 13 13 L24 13 L28 17 L51 17 C54 17 56 19 56 22 L56 48 C56 51 54 53 51 53 L13 53 C10 53 8 51 8 48 Z"
        fill="url(#folderGradient)"
        filter="url(#dropShadow)"
      />
      
      {/* フォルダータブ */}
      <path
        d="M8 18 C8 15 10 13 13 13 L24 13 L28 17 L51 17 C54 17 56 19 56 22 L56 18 C56 15 54 13 51 13 L28 13 L24 9 L13 9 C10 9 8 11 8 14 Z"
        fill="url(#tabGradient)"
      />
      
      {/* ハイライト効果 */}
      <path
        d="M13 15 L24 15 L27 18 L49 18 C51 18 52 19 52 20 L52 19 C52 18 51 17 49 17 L27 17 L24 14 L13 14 C11 14 10 15 10 16 L10 17 C10 16 11 15 13 15 Z"
        fill="rgba(255,255,255,0.4)"
      />
    </svg>
  );
}