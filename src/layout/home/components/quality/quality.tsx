import { Image_selo } from '../../../../assets/image';

function Quality() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-evenly p-8">
      <section>
        <div className="flex justify-center">
          <p className="text-center text-2xl font-bold">
            Certificada internacionalmente com altos padrões de qualidades
          </p>
        </div>
      </section>

      <div className="flex flex-col justify-evenly items-center lg:flex-row">
        <section className="flex flex-col justify-center items-center">
          <img className="block" src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A certificação ISO 9001 garante que a empresa segue padrões
            internacionais de gestão da qualidade. Isso significa que todos os
            processos foram auditados por um órgão oficial, comprovando que a
            empresa trabalha de forma organizada, com foco na satisfação do
            cliente e na melhoria contínua. Essa certificação mostra o
            compromisso da empresa em oferecer produtos de alta qualidade,
            seguros e confiáveis, além de um atendimento eficiente.
          </p>
        </section>

        <section className="flex flex-col justify-center items-center">
          <img src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A certificação ISO 14001 é o padrão ambiental mais reconhecido no
            mundo. Ela garante que a empresa segue um sistema eficiente de
            gestão ambiental, focado em reduzir impactos e adotar as melhores
            práticas sustentáveis. Isso inclui o uso de materiais com menor
            impacto ambiental, ações de redução, reutilização e reciclagem de
            resíduos, além da conservação de recursos naturais e eficiência
            energética para ajudar a combater o aquecimento global. A empresa
            cumpre rigorosamente todas as leis e normas ambientais, e todos os
            colaboradores recebem treinamento para prevenir acidentes e aumentar
            a conscientização ambiental. Todos esses processos foram auditados e
            certificados por um órgão oficial.
          </p>
        </section>

        <section className="flex flex-col justify-center items-center">
          <img src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A certificação ISO 13485 significa que nosso sistema de gestão da
            qualidade demonstra capacidade de fornecer dispositivos médicos e
            serviços relacionados que atendem consistentemente aos requisitos
            dos consumidores e às exigências regulatórias aplicáveis a
            dispositivos médicos e serviços relacionados.
          </p>
        </section>

        <section className="flex flex-col justify-center items-center">
          <img src={Image_selo} alt="Água Eletróolse" />
          <p className="text-center">
            A certificação ISO 13485 significa que nosso sistema de gestão da
            qualidade demonstra capacidade de fornecer dispositivos médicos e
            serviços relacionados que atendem consistentemente aos requisitos
            dos consumidores e às exigências regulatórias aplicáveis a
            dispositivos médicos e serviços relacionados.
          </p>
        </section>
      </div>
    </div>
  );
}

export { Quality };
