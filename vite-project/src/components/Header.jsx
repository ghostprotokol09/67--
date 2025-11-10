export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Лендинг</h1>
      <nav className="space-x-4">
        <a href="#" className="hover:text-gray-200">Главная</a>
        <a href="#" className="hover:text-gray-200">О нас</a>
        <a href="#" className="hover:text-gray-200">Контакты</a>
      </nav>
    </header>
  )
}
