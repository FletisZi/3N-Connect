import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon, Users2Icon, AwardIcon, TargetIcon } from 'lucide-react';
export const AboutPage = () => {
  return <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Sobre a 3n Connect</h1>
            <p className="text-lg max-w-3xl mx-auto">
              Conheça nossa história, missão e os valores que guiam nossa
              empresa na busca pela excelência em soluções de TI.
            </p>
          </div>
        </div>
      </section>
      {/* About Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Quem Somos</h2>
              <p className="text-gray-600 mb-4">
                A 3n Connect nasceu da paixão por tecnologia e da vontade de
                oferecer soluções de TI acessíveis e de qualidade para empresas
                e residências.
              </p>
              <p className="text-gray-600 mb-4">
                Com anos de experiência no mercado, nossa equipe é formada por
                profissionais qualificados e comprometidos em entregar o melhor
                serviço possível, sempre buscando a satisfação total dos nossos
                clientes.
              </p>
              <p className="text-gray-600">
                Atendemos clientes de diversos portes, desde usuários domésticos
                até empresas de médio porte, sempre com o mesmo compromisso de
                excelência e dedicação em cada projeto.
              </p>
            </div>
            <div className="flex justify-center">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1976&q=80" alt="Equipe 3n Connect" className="rounded-lg shadow-xl max-w-full" />
            </div>
          </div>
        </div>
      </section>
      {/* Mission, Vision, Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Nossa Missão, Visão e Valores
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conheça os princípios que guiam nossas ações e decisões diárias.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <TargetIcon className="h-8 w-8 text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">Missão</h3>
              <p className="text-gray-600 text-center">
                Proporcionar soluções tecnológicas de qualidade que otimizem
                processos e facilitem o dia a dia dos nossos clientes,
                contribuindo para o desenvolvimento e crescimento de seus
                negócios.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <Users2Icon className="h-8 w-8 text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">Visão</h3>
              <p className="text-gray-600 text-center">
                Ser reconhecida como referência em soluções de TI, destacando-se
                pela excelência no atendimento, qualidade dos serviços e
                compromisso com a satisfação dos clientes.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <AwardIcon className="h-8 w-8 text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">
                Valores
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-gray-600">
                    Excelência no atendimento
                  </span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-gray-600">
                    Compromisso com resultados
                  </span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-gray-600">Ética e transparência</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-gray-600">Inovação constante</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-gray-600">Responsabilidade social</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Our Differentials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nossos Diferenciais</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              O que nos torna a escolha certa para cuidar da sua infraestrutura
              de TI.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 h-6 w-6 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Atendimento Personalizado
                  </h3>
                  <p className="text-gray-600">
                    Entendemos que cada cliente tem necessidades únicas. Por
                    isso, oferecemos soluções personalizadas que atendem
                    especificamente às suas demandas.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 h-6 w-6 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Equipe Qualificada
                  </h3>
                  <p className="text-gray-600">
                    Nossa equipe é composta por profissionais certificados e em
                    constante atualização para oferecer as melhores soluções do
                    mercado.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 h-6 w-6 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Suporte Contínuo
                  </h3>
                  <p className="text-gray-600">
                    Oferecemos suporte técnico contínuo para garantir que seus
                    sistemas e equipamentos funcionem sempre da melhor forma
                    possível.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 h-6 w-6 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Transparência</h3>
                  <p className="text-gray-600">
                    Trabalhamos com total transparência em nossos processos e
                    preços, sem surpresas ou custos ocultos para nossos
                    clientes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="bg-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Pronto para trabalhar com a 3n Connect?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Entre em contato conosco hoje mesmo e descubra como podemos ajudar a
            otimizar seus sistemas e equipamentos.
          </p>
          <Link to="/contato" className="bg-white text-red-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-md inline-block">
            Fale Conosco
          </Link>
        </div>
      </section>
    </div>;
};