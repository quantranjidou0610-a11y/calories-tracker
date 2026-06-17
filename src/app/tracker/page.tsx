export default function TrackerPage(){

    const mockLog=[
        {id:1,name:"ライス",calories:200},
        {id:2,name:"鶏もも肉",calories:300}
    ]

    const foodCategories=[
        {id:1,name:"ライス",calories:150,unit:100},
        {id:2,name:"鶏もも肉",calories:130,unit:100},
        {id:3,name:"ゆで卵",calories:78,unit:1}
    ]
    return(
        <div className="max-w-md mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4 text-center">記録画面</h1>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-5">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">手入力</h2>
                <input className="w-full p-2 mb-2 border rounded-md bg-white" placeholder="品名" />
                <input className="w-full p-2 mb-2 border rounded-md bg-white"placeholder="カロリー" />
                <button className="w-full bg-blue-500 text-white p-2 rounded-md">追加</button>
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-5">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">カテゴリーから選択</h2>
                <div className="space-y-4">
                    <select className="w-full p-3 bg-gray-50 rounded-md border border-gray-200 outline-none focus:ring-2 focus:ring-green-500">
                        <option>鶏もも肉 (150 kcal/100g)</option>
                        <option>ライス (130 kcal/100g)</option>
                        <option>ゆで卵 (78 kcal/個)</option>
                    </select>
                    <input className="w-full p-3 bg-gray-50 rounded-md border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" placeholder="数量/グラム数..." />
                    <p className="w-full p-3 bg-gray-50 rounded-md "></p>
                    <button className="w-full py-3 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition">追加</button>
                </div>
             </section>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-5 space-y-2">
                <h2 className="text-lg font-semibold mb-4 text-gray-700">今日の食事ログ</h2>
                {mockLog.map((log)=>(
                    <div key={log.id} className="flex justify-between p-3 border rounded-md shadow-sm">
                        <span>{log.name}</span>
                        <span className="font-semibold">{log.calories} kcal</span>
                    </div>
                ))}
            </div>

        </div>

    )
}