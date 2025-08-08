import React from "react";
import "./About.css";
import { MapTo } from '@adobe/aem-react-editable-components';

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">Sobre Nós</h1>
      <p className="about-subtitle">
        Bem-vindo ao nosso sistema de agendamento pet! Aqui você encontra agilidade, cuidado e amor pelos animais.
      </p>

      <div className="about-content">
        <div className="about-section">
          <h2>Nossa Missão</h2>
          <p>
            Facilitar o acesso a serviços veterinários e estéticos com uma plataforma moderna,
            simples de usar e eficiente, pensando sempre no bem-estar dos pets.
          </p>
        </div>

        <div className="about-section">
          <h2>O Que Oferecemos</h2>
          <ul>
            <li>Agendamento online rápido e seguro</li>
            <li>Profissionais qualificados</li>
            <li>Atendimento humanizado para você e seu pet</li>
            <li>Interface simples e intuitiva</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Nosso Time</h2>
          <p>
            Somos apaixonados por tecnologia e animais. Unimos o melhor dos dois mundos
            para oferecer uma experiência única a cada usuário.
          </p>
        </div>
      </div>
    </div>
  );
};

export default  MapTo('catalogo/components/about')(About);