import styles from './Skeleton.module.css'

export function Skeleton({ width, height, radius, style }) {
  return (
    <span
      className={styles.skeleton}
      style={{ width, height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  )
}

export function SkeletonProfile() {
  return (
    <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>
      <div style={{ flexShrink: 0 }}>
        <Skeleton width={200} height={200} radius="50%" style={{ display: 'block', marginBottom: 16 }} />
        <Skeleton width={180} height={22} radius={6} style={{ display: 'block', marginBottom: 8 }} />
        <Skeleton width={120} height={16} radius={6} style={{ display: 'block', marginBottom: 16 }} />
        <Skeleton width={180} height={14} radius={6} style={{ display: 'block', marginBottom: 8 }} />
        <Skeleton width={140} height={14} radius={6} style={{ display: 'block', marginBottom: 8 }} />
        <Skeleton width={160} height={14} radius={6} style={{ display: 'block' }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <Skeleton width="100%" height={88} radius={10} style={{ display: 'block' }} />
          </div>
        ))}
      </div>
    </div>
  )
}
