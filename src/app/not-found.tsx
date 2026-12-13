export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ background: '#35113F', color: '#F8F3EC', fontFamily: 'system-ui', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0, textAlign: 'center' }}>
        <div>
          <h1 style={{ fontWeight: 400 }}>404 · الصفحة غير موجودة</h1>
          <p><a href="/en/" style={{ color: '#C5A66C' }}>Home</a> · <a href="/ar/" style={{ color: '#C5A66C' }}>الرئيسية</a></p>
        </div>
      </body>
    </html>
  );
}
