export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        Мій Dockerized React + Tailwind Проект
      </h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-700">
          Цей додаток запускається в Docker контейнері з гарячим перезавантаженням!
        </p>
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
          Тестова кнопка
        </button>
      </div>
    </div>
  );
}