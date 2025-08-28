import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircleIcon,
  MonitorIcon,
  WifiIcon,
  ShieldIcon,
  ArrowRightIcon,
} from "lucide-react";
export const HomePage = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Soluções em TI para seu{" "}
                <span className="text-red-500">negócio</span> e{" "}
                <span className="text-red-500">residência</span>
              </h1>
              <p className="text-lg mb-8">
                Oferecemos serviços completos de suporte, manutenção e
                infraestrutura para manter seus equipamentos e sistemas
                funcionando perfeitamente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/servicos"
                  className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-md text-center"
                >
                  Nossos Serviços
                </Link>
                <Link
                  to="/contato"
                  className="bg-transparent border border-white hover:bg-white hover:text-gray-900 text-white font-medium py-3 px-6 rounded-md text-center"
                >
                  Entre em Contato
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://plus.unsplash.com/premium_photo-1683134022335-921a23ff37a3?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wzfHx8ZW58MHx8fHx8"
                alt="Serviços de TI"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Services Preview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nossos Serviços</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Oferecemos soluções completas para todas as suas necessidades de
              TI, desde manutenção básica até implementação de sistemas de
              segurança avançados.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <MonitorIcon className="text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Manutenção de Computadores
              </h3>
              <p className="text-gray-600 mb-4">
                Formatação, limpeza e manutenção preventiva e corretiva para
                seus equipamentos.
              </p>
              <Link
                to="/servicos"
                className="text-red-600 font-medium flex items-center"
              >
                Saiba mais <ArrowRightIcon size={16} className="ml-1" />
              </Link>
            </div>
            {/* Service 2 */}
            <div className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <WifiIcon className="text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Infraestrutura de Rede
              </h3>
              <p className="text-gray-600 mb-4">
                Instalação e configuração de redes domésticas e empresariais com
                alto desempenho.
              </p>
              <Link
                to="/servicos"
                className="text-red-600 font-medium flex items-center"
              >
                Saiba mais <ArrowRightIcon size={16} className="ml-1" />
              </Link>
            </div>
            {/* Service 3 */}
            <div className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <WifiIcon className="text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Configuração de Roteadores
              </h3>
              <p className="text-gray-600 mb-4">
                Instalação e configuração de roteadores para melhor cobertura e
                segurança.
              </p>
              <Link
                to="/servicos"
                className="text-red-600 font-medium flex items-center"
              >
                Saiba mais <ArrowRightIcon size={16} className="ml-1" />
              </Link>
            </div>
            {/* Service 4 */}
            <div className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <ShieldIcon className="text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Sistemas de Segurança
              </h3>
              <p className="text-gray-600 mb-4">
                Instalação e configuração de câmeras e sistemas de segurança
                eletrônica.
              </p>
              <Link
                to="/servicos"
                className="text-red-600 font-medium flex items-center"
              >
                Saiba mais <ArrowRightIcon size={16} className="ml-1" />
              </Link>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              to="/servicos"
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-md inline-block"
            >
              Ver Todos os Serviços
            </Link>
          </div>
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Por que escolher a 3n Connect?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nossa equipe de profissionais qualificados está pronta para
              atender todas as suas necessidades em TI com excelência e
              comprometimento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Profissionais Qualificados
                  </h3>
                  <p className="text-gray-600">
                    Nossa equipe é formada por técnicos experientes e
                    certificados nas melhores tecnologias do mercado.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Atendimento Rápido
                  </h3>
                  <p className="text-gray-600">
                    Priorizamos a agilidade no atendimento para minimizar o
                    tempo de inatividade dos seus sistemas.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Soluções Personalizadas
                  </h3>
                  <p className="text-gray-600">
                    Desenvolvemos soluções específicas para atender às
                    necessidades únicas de cada cliente.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Suporte Contínuo
                  </h3>
                  <p className="text-gray-600">
                    Oferecemos suporte técnico contínuo para garantir o
                    funcionamento perfeito dos seus sistemas.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Preços Competitivos
                  </h3>
                  <p className="text-gray-600">
                    Mantemos preços justos e transparentes, com excelente
                    relação custo-benefício.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start mb-4">
                <CheckCircleIcon className="text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Garantia de Serviço
                  </h3>
                  <p className="text-gray-600">
                    Todos os nossos serviços possuem garantia, assegurando sua
                    total satisfação.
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
            Pronto para transformar sua experiência com TI?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Entre em contato conosco hoje mesmo e descubra como podemos ajudar a
            otimizar seus sistemas e equipamentos.
          </p>
          <Link
            to="/contato"
            className="bg-white text-red-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-md inline-block"
          >
            Solicitar Orçamento
          </Link>
        </div>
      </section>
    </div>
  );
};
