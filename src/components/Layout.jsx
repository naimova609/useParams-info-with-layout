import React from 'react'
import { Link, Outlet } from 'react-router'
import logo from "../assets/Logo.png";
import group33 from '../assets/Group 336964.png'



const Layout = () => {
  return (
    <div>
      <header className="mx-10 my-10">
        <section className="flex justify-between items-center gap-15">
          <img src={logo} alt="" />
          <section className="flex justify-center gap-15 items-center">
            <p>okoprom@gmail.com</p>
            <p>+7 (800) 707-31-01</p>
            <p>Доставка и оплата</p>
            <p>Гарантия</p>
          </section>
        </section>
        <br />
        <section className="flex justify-start gap-5 items-center ">
          <span className="bg-gray-200 py-2 px-5 rounded">
            <Link to="/">Home</Link>
          </span>
          <span className="bg-gray-200 py-2 px-5 rounded">
            Наше производство
          </span>
          <span className="bg-gray-200 py-2 px-5 rounded">О компании</span>
          <span className="bg-gray-200 py-2 px-5 rounded">Контакты</span>
        </section>
      </header>
      <main className="mx-10 my-5">
        <Outlet />
      </main>
      <br />
      <footer>
        <section className="bg-[#202226] text-white p-10 mx-10 rounded-2xl flex justify-between">
          <section>
            <p className="text-4xl font-bold">
              Будем рады ответить
              <br /> на все интересующие
              <br /> вопросы
            </p>
            <br />
            <p>
              Оставьте заявку и мы вам вскоре позвоним <br /> и проконсультируем
              по всем интересующим вопросам
            </p>
          </section>
          <section className="w-[60%]">
            <input
              type="text"
              className="w-full border-b-1 outline-none border-gray-500 py-2"
              placeholder="Ваше имя"
            />
            <br />
            <br />
            <input
              type="text"
              className="w-full border-b-1 outline-none border-gray-500 py-2"
              placeholder="+ 7 (___) __ __"
            />
            <br />
            <br />
            <input
              type="text"
              className="w-full border-b-1 outline-none border-gray-500 py-2"
              placeholder="E-mail (необязательно)"
            />
          </section>
        </section>
        <br />
        <br />
        <br />
        <section className="bg-[#F4F5F8] p-10">
          <img src={logo} alt="" />
          <br />
          <hr />
          <br />
          <section className="flex justify-between items-start">
            <section>
              <p className="text-3xl font-bold">
                Тураевское шоссе дом 17, д.
                <br /> Островцы, Раменский район,
                <br /> МО, Россия
              </p>
              <br />
              <p className="text-2xl">+7 (800) 707-31-01</p>
              <br />
              <p className="text-2xl">okoprom@gmail.com</p>
              <br />
              <div className="flex justify-start gap-4 items-center">
                <button className="bg-black text-white py-2 px-5 rounded">
                  Whatsapp
                </button>
                <button className="bg-black text-white py-2 px-5 rounded">
                  Telegram
                </button>
              </div>
              <br />
              <img src={group33} alt="" />
            </section>
            <section>
              <p className="font-bold text-1xl">Наша продукция</p>
              <br />
              <p>Станки для разделки кабеля</p>
              <p>Сепараторы</p>
              <p>Станок для разделки теплообменников</p>
              <p>Разделка радиаторов</p>
              <p>Запасные части</p>
              <p>Другое</p>
            </section>
            <section>
              <p className="font-bold text-1xl">Информация</p>
              <br />
              <p>Доставка и оплата</p>
              <p>Гарантия</p>
              <p>Служба контроля качества</p>
              <p>Наше производство</p>
              <p>О компании</p>
              <p>Контакты</p>
            </section>
          </section>
          <br />
          <hr />
          <br />
          <section className='flex justify-between'>
            <p>Интернет магазин "Окопром" © 2021 Все права защищены</p>
            <p>Политика конфиденциальности</p>
          </section>
        </section>
      </footer>
    </div>
  );
}

export default Layout
