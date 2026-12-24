export default function Loading() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-transparent overflow-hidden pointer-events-none">
      <div
        className="h-full w-1/2 animate-pulse"
        style={{
          background:
            'linear-gradient(90deg, #7c3aed 0%, #22d3ee 50%, #7c3aed 100%)',
        }}
      />
    </div>
  )
}
