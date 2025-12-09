import React, { useEffect, useState } from 'react'
import axios from "axios";
import { useParams } from 'react-router';
import group6024 from '../assets/Group 336924.png'
import group3368 from "../assets/Group 336876.png";

const About = () => {
    const api = "https://to-dos-api.softclub.tj/api/to-dos";
    const urlImage = "https://to-dos-api.softclub.tj/images";
    const { id } = useParams();
    const [users, setUsers] = useState({});
    async function get() {
      try {
        const { data } = await axios.get(`${api}/${id}`);
        setUsers(data.data);
      } catch (error) {
        console.log(error);
      }
    }
    useEffect(() => {
      get();
    }, []);
    console.log('====================================');
    console.log(users);
    console.log('====================================');
    return (
      <>
        <p className="text-2xl font-bold text-center">Info</p>
        <br />
        <br />
        <div className="bg-[#202226] text-white p-10 rounded-2xl flex justify-between">
          <div>
            <br />
            <br />
            <p className="text-4xl font-bold">{users?.name}</p>
            <p className="text-2xl font-bold">{users?.description}</p>
            <br />
            <p>SG-006-1 Станок для разделки кабеля (Автоматический)</p>
            <br />
            <img src={group3368} alt="" />
            <br />
            <br />
            <br />
            <p className='text-2xl font-bold'>209 000 ₽</p>
            <br />
            <br />
            <button className="bg-white text-black py-2 px-5 rounded">
              Buy
            </button>
          </div>
          {users?.images?.map((img) => (
            <div key={img.id}>
              <img
                className="w-150 h-150 rounded-2xl my-2"
                src={`${urlImage}/${img.imageName}`}
                alt=""
              />
            </div>
          ))}
        </div>
        <br />
        <br />
        <div className="flex justify-start gap-10">
          <p>Описание</p>
          <p>Характеристики</p>
          <p>Видео</p>
          <p>Запасные части</p>
        </div>
        <br />
        <hr />
        <br />
        <div className="flex justify-center gap-20 items-start">
          <p>
            Универсальность этого станка состоит в том что на нем можно
            разделать не только обычные кабеля в пвх изоляции, но и
            бронированные кабеля до 45 мм диаметром. Это возможно за счет
            редуктора и небольшого оборота двигателя, ведь бронированные кабеля
            тяжелее прорезаются и нужно больше силы на то что бы протянуть
            кабель через отверстие. На станках же с ременной передачей и быстрой
            скоростью работы бронированный кабель просто-напросто застрянет в
            станке.
            <br />
            <br />
            На станке 7 отверстий первые два не только режут кабель но и давят.
            Остальные отверстия режут кабель с Двух сторон, что облегчает работу
            оператора.
            <br />
            <br /> У станка есть амортизационные пружины которые давят на
            верхний вал. Во время работы, пропуская кабель через отверстия
            верхние валы приподнимается и прорезает изоляцию. Двумя барашками
            сверху можно регулировать силу давления и настроиться под
            определенную глубину изоляции кабеля.
            <br />
            <br /> Установлены сменные дисковые ножи которые в случае
            необходимости можно легко заменить. Так же легко заменить ремни
            станка, это основные расходные материалы в работе со станком. <br />
            <br /> На нем есть три кнопки: Аварийный Стоп (сверху) - нужен для
            мгновенной остановки двигателя в случае если застрял кабель или
            перчатку оператора затянуло в отверстие, кнопка старта и кнопка
            стоп. Последние два нужно использовать в обычном режиме, Аварийный
            же только в крайнем случае иначе это привет к его быстрому износу.
          </p>
          <img src={group6024} alt="" />
        </div>
      </>
    );
}

export default About