import React from 'react';
import { Link } from 'react-router-dom';
import { MonitorIcon, WifiIcon, ShieldIcon, ServerIcon, CloudIcon, DatabaseIcon, HardDriveIcon, BugIcon } from 'lucide-react';
export const ServicesPage = () => {
  const services = [{
    id: 1,
    title: 'Formatação de Computadores',
    description: 'Formatação completa com backup de dados, instalação de sistema operacional e programas essenciais.',
    icon: <MonitorIcon className="h-10 w-10 text-red-600" />,
    features: ['Backup completo dos seus dados', 'Instalação do sistema operacional de sua preferência', 'Configuração de programas essenciais', 'Atualização de drivers e software']
  }, {
    id: 2,
    title: 'Manutenção Preventiva',
    description: 'Limpeza física e otimização de software para manter seu computador funcionando com desempenho máximo.',
    icon: <HardDriveIcon className="h-10 w-10 text-red-600" />,
    features: ['Limpeza interna de componentes', 'Remoção de poeira e sujeira', 'Aplicação de pasta térmica', 'Otimização de software e sistema']
  }, {
    id: 3,
    title: 'Infraestrutura de Rede',
    description: 'Instalação e configuração de redes domésticas e empresariais para garantir conectividade estável e segura.',
    icon: <WifiIcon className="h-10 w-10 text-red-600" />,
    features: ['Cabeamento estruturado', 'Configuração de switches e access points', 'Otimização de velocidade e cobertura', 'Segmentação de redes para maior segurança']
  }, {
    id: 4,
    title: 'Configuração de Roteadores',
    description: 'Instalação e configuração de roteadores para melhor cobertura de sinal e segurança da sua rede.',
    icon: <WifiIcon className="h-10 w-10 text-red-600" />,
    features: ['Configuração de roteadores e repetidores', 'Otimização de sinal e cobertura', 'Configuração de segurança e firewall', 'Controle de acesso e QoS (Quality of Service)']
  }, {
    id: 5,
    title: 'Sistemas de Segurança',
    description: 'Instalação e configuração de câmeras e sistemas de segurança eletrônica para residências e empresas.',
    icon: <ShieldIcon className="h-10 w-10 text-red-600" />,
    features: ['Instalação de câmeras de segurança', 'Configuração de sistemas de CFTV', 'Acesso remoto via smartphone', 'Sistemas de alarme e monitoramento']
  }, {
    id: 6,
    title: 'Remoção de Vírus',
    description: 'Eliminação de malware, vírus e outras ameaças digitais que comprometem o desempenho e segurança.',
    icon: <BugIcon className="h-10 w-10 text-red-600" />,
    features: ['Varredura completa do sistema', 'Remoção de malware e vírus', 'Recuperação de arquivos afetados', 'Instalação de proteção antivírus']
  }, {
    id: 7,
    title: 'Servidores e Virtualização',
    description: 'Implementação e manutenção de servidores físicos e virtuais para empresas de todos os portes.',
    icon: <ServerIcon className="h-10 w-10 text-red-600" />,
    features: ['Instalação e configuração de servidores', 'Soluções de virtualização', 'Backup e recuperação de dados', 'Monitoramento e manutenção contínua']
  }, {
    id: 8,
    title: 'Backup e Armazenamento',
    description: 'Soluções de backup e armazenamento para proteger seus dados importantes contra perdas.',
    icon: <DatabaseIcon className="h-10 w-10 text-red-600" />,
    features: ['Implementação de rotinas de backup', 'Soluções de armazenamento em nuvem', 'Recuperação de dados perdidos', 'Sistemas redundantes para maior segurança']
  }];
  return <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Nossos Serviços</h1>
            <p className="text-lg max-w-3xl mx-auto">
              Oferecemos soluções completas em TI para atender todas as
              necessidades do seu negócio ou residência. Conheça abaixo todos os
              nossos serviços.
            </p>
          </div>
        </div>
      </section>
      {/* Services List Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(service => <div key={service.id} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex justify-center mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-center">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-center">
                    {service.description}
                  </p>
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-medium mb-2 text-gray-700">Inclui:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => <li key={index} className="flex items-start">
                          <span className="text-red-600 mr-2">✓</span>
                          <span className="text-gray-600">{feature}</span>
                        </li>)}
                    </ul>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </section>
      {/* Custom Solutions Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Soluções Personalizadas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Não encontrou o serviço que procura? Entre em contato conosco para
              discutir soluções personalizadas para as necessidades específicas
              do seu negócio.
            </p>
          </div>
          <div className="text-center">
            <Link to="/contato" className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-md inline-block">
              Solicitar Orçamento Personalizado
            </Link>
          </div>
        </div>
      </section>
    </div>;
};