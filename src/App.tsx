import React, { useState } from 'react';
import { Truck, Heart, Users, Target } from 'lucide-react';

function App() {
  const campaignData = {
    title: "Apoio à Paralisação dos Caminhoneiros",
    raised: 127650,
    goal: 500000,
    supporters: 2847,
    id: "5654893"
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const progressPercentage = (campaignData.raised / campaignData.goal) * 100;

  const handleDonationClick = (value: number) => {
    window.open('https://www.google.com', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-blue-900">CaminhoneirosUnidos</span>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Criar vaquinha
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Category */}
        <div className="text-center mb-6">
          <span className="text-sm text-gray-600 uppercase tracking-wide font-medium">
            PROJETOS SOCIAIS / VOLUNTARIADO
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-4 leading-tight max-w-3xl mx-auto">
          {campaignData.title}
        </h1>

        {/* ID */}
        <div className="text-center mb-8">
          <span className="text-sm text-gray-500">ID: {campaignData.id}</span>
        </div>

        {/* Campaign Image */}
        <div className="relative mb-8 max-w-2xl mx-auto">
          <img 
            src="https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop"
            alt="Pessoa meditando ao pôr do sol"
            className="w-full h-64 object-cover rounded-xl shadow-lg"
          />
          <div className="absolute top-4 right-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <Heart className="w-6 h-6 text-gray-400 hover:text-red-500 transition-colors" />
            </div>
          </div>
        </div>

        {/* Hearts/Supporters */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex -space-x-1 mr-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                <Heart className="w-4 h-4 text-white fill-current" />
              </div>
            ))}
            <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
              <span className="text-sm font-bold text-gray-600">+</span>
            </div>
          </div>
          <span className="text-base text-gray-700 font-medium">
            {campaignData.supporters} corações recebidos 💚
          </span>
        </div>

        {/* Donation Stats Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <div className="text-sm text-gray-500 mb-2 uppercase tracking-wide">Arrecadado</div>
            <div className="text-4xl font-bold text-blue-600 mb-4">
              {formatCurrency(campaignData.raised)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-2 uppercase tracking-wide">Meta</div>
              <div className="text-xl font-semibold text-gray-700">
                {formatCurrency(campaignData.goal)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-2 uppercase tracking-wide">Apoiadores</div>
              <div className="text-xl font-semibold text-gray-700">
                {campaignData.supporters}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Progresso</span>
              <span className="text-sm font-medium text-gray-700">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Donation Button */}
          <button 
            onClick={() => window.open('https://www.google.com', '_blank')}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-6 rounded-xl text-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Quero Ajudar
          </button>
        </div>

        {/* Organizer Info */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 max-w-2xl mx-auto">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-lg text-gray-900 mb-1">Sindicato Nacional</div>
              <div className="text-sm text-gray-600 mb-2">São Paulo / SP</div>
              <div className="text-sm text-blue-600 mb-2">Ativo(a) no Caminhoneiros Unidos desde janeiro/2021</div>
              <div className="text-sm text-gray-500 mb-1">27 vaquinhas criadas • 6 vaquinhas apoiadas</div>
              <div className="text-sm text-gray-500 mb-3">🔗 Redes sociais: 1</div>
              <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">
                Leia mais
              </button>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 max-w-2xl mx-auto">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Descrição da Campanha</h3>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Esta campanha foi criada para apoiar os caminhoneiros brasileiros durante este momento de paralisação. 
              Os recursos arrecadados serão destinados para auxiliar os profissionais que enfrentam dificuldades 
              financeiras durante este período.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Os caminhoneiros são essenciais para o funcionamento da economia brasileira, transportando mercadorias 
              e garantindo o abastecimento em todo o país. Sua contribuição fará a diferença na vida desses 
              trabalhadores e suas famílias.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Juntos, podemos demonstrar nossa solidariedade e apoio a essa categoria tão importante para o Brasil. 
              Cada doação, independente do valor, representa um gesto de carinho e reconhecimento pelo trabalho 
              desses profissionais.
            </p>
          </div>
        </div>

        {/* Donation Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 max-w-2xl mx-auto">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
            QUAL VALOR VOCÊ DESEJA DOAR?
          </h3>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[30, 50, 100, 200, 300, 500].map((value) => (
              <button
                key={value}
                onClick={() => handleDonationClick(value)}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                R$ {value}
              </button>
            ))}
            {[750, 1000, 1500].map((value) => (
              <button
                key={value}
                onClick={() => handleDonationClick(value)}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                R$ {value}
              </button>
            ))}
          </div>

        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto">
          <h3 className="font-bold text-xl text-gray-900 mb-6 text-center">
            Tudo o que você precisa saber sobre o Caminhoneiros Unidos
          </h3>
          
          <div className="space-y-4">
            <details className="border-b border-gray-200 pb-4">
              <summary className="font-medium text-gray-900 cursor-pointer hover:text-blue-600 transition-colors py-2">
                Como ajudar os Caminhoneiros?
              </summary>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                Você pode contribuir através do botão "Quero Ajudar" ou via PIX usando nossa chave.
              </p>
            </details>

            <details className="border-b border-gray-200 pb-4">
              <summary className="font-medium text-gray-900 cursor-pointer hover:text-blue-600 transition-colors py-2">
                Quando a vaquinha foi criada?
              </summary>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                Esta campanha foi criada em 02/08/2025 para apoiar os caminhoneiros.
              </p>
            </details>

            <details className="border-b border-gray-200 pb-4">
              <summary className="font-medium text-gray-900 cursor-pointer hover:text-blue-600 transition-colors py-2">
                Qual a meta da vaquinha?
              </summary>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                Nossa meta é arrecadar {formatCurrency(campaignData.goal)} para apoiar os caminhoneiros.
              </p>
            </details>

            <details className="pb-4">
              <summary className="font-medium text-gray-900 cursor-pointer hover:text-blue-600 transition-colors py-2">
                Quanto a vaquinha já arrecadou?
              </summary>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                Até agora arrecadamos {formatCurrency(campaignData.raised)} com {campaignData.supporters} apoiadores.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;