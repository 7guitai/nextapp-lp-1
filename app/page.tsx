export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="p-6 bg-white shadow-sm flex justify-between items-center fixed w-full top-0 z-10">
        <h1 className="text-xl font-bold text-blue-600">My Service</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          お問い合わせ
        </button>
      </header>

      {/* ヒーローセクション（トップ） */}
      <section className="pt-32 pb-20 px-6 text-center bg-blue-50">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
          あなたの課題を解決する<br />最高のサービス
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          簡単、速い、そして美しい。今すぐ始めましょう。
        </p>
        <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 shadow-lg transition">
          無料で始める
        </button>
      </section>

      {/* サービス内容セクション */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">選ばれる3つの理由</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ✨
              </div>
              <h4 className="text-xl font-bold mb-2">特徴 {item}</h4>
              <p className="text-gray-600">ここにサービスの特徴や具体的な強みを記載します。</p>
            </div>
          ))}
        </div>
      </section>
      {/* フッター */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        <p>&copy; 2026 My Service. All rights reserved.</p>
      </footer>
    </main>
  );
}