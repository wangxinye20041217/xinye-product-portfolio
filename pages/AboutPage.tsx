
import React from 'react';
import SectionHeader from '../components/SectionHeader';
import NeoCard from '../components/NeoCard';
import { Sparkles, Coffee, Code2, Rocket, Heart, Smile } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24">
      <SectionHeader title="关于我" bgColor="bg-yellow-300" />
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Bio Card */}
        <NeoCard className="md:col-span-8 p-10 bg-white relative">
          <div className="absolute -top-4 -right-4 bg-pink-400 brutalist-border p-3 rotate-12">
            <Smile className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-4xl font-black mb-8 italic underline decoration-blue-400 decoration-8 underline-offset-8">
            理解用户，用数据验证产品。
          </h3>
          <div className="space-y-6 text-xl font-bold text-gray-700 leading-relaxed">
            <p>
              我是汪欣晔，一名纽约大学主修数学、辅修计算机的大四学生，正寻求C端产品经理的全职机会。我的数学背景让我习惯于用逻辑和结构来拆解万物。
            </p>
            <p>
              在产品实践中，我倾向于先通过用户研究建立假设，再设计A/B测试进行验证，最终依赖数据指导产品的迭代方向，确保每一步优化都有据可依。
            </p>
            <p>
              我对未知领域始终保持好奇，习惯通过快速学习和搭建最小化项目来建立认知。我相信，持续学习是产品经理最重要的能力之一。
            </p>
          </div>
        </NeoCard>

        {/* Personality Box */}
        <NeoCard className="md:col-span-4 p-8 bg-green-100 flex flex-col items-center justify-center text-center gap-6">
          <div className="relative">
             <div className="w-32 h-32 rounded-full brutalist-border bg-white flex items-center justify-center">
                <Heart className="w-16 h-16 text-pink-500 fill-pink-500" />
             </div>
             <div className="absolute -bottom-2 -right-2 bg-yellow-400 brutalist-border p-2 rounded-lg font-black text-xs">ESTP</div>
          </div>
          <div>
            <h4 className="text-2xl font-black">能力关键词</h4>
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {['结构化思维', '用户敏感度', '数据驱动', '好奇心强', '执行力', '持续迭代'].map(t => (
                <span key={t} className="bg-white brutalist-border px-3 py-1 font-black text-sm">{t}</span>
              ))}
            </div>
          </div>
        </NeoCard>

        {/* Lifestyle Grid */}
        <NeoCard className="md:col-span-4 p-8 bg-blue-100 flex flex-col gap-6">
          <div className="bg-white brutalist-border p-3 w-max rounded-xl">
             <Coffee className="w-8 h-8 text-blue-500" />
          </div>
          <h4 className="text-2xl font-black italic">学习与充电</h4>
          <ul className="font-bold text-lg text-gray-700 space-y-3">
            <li>- 阅读产品拆解与数据复盘，提升判断力。</li>
            <li>- 通过跑步和城市散步为大脑恢复精力。</li>
            <li>- 面对新领域，习惯先搭建知识框架，再通过实践加深理解。</li>
          </ul>
        </NeoCard>

        <NeoCard className="md:col-span-8 p-10 bg-black text-white flex flex-col justify-center gap-6">
           <h4 className="text-3xl font-black italic flex items-center gap-4">
             <Rocket className="w-10 h-10 text-yellow-400" />
             我在寻找什么
           </h4>
           <div className="space-y-4">
                <p className="text-xl font-bold text-gray-200">寻找C端产品经理实习/校招机会（用户增长、体验优化、AI工具方向）。</p>
                <ul className="text-lg font-medium text-gray-400 space-y-2 pl-4">
                    <li>- 擅长从用户行为中发现问题，用A/B测试验证假设；</li>
                    <li>- 习惯用数据指标衡量产品迭代效果，驱动增长；</li>
                    <li>- 具备与研发、设计高效协作，共同推动项目落地的经验。</li>
                </ul>
                <p className="text-lg font-bold text-gray-200 pt-4">欢迎随时通过页脚邮箱与我交流。</p>
            </div>
        </NeoCard>
      </div>
    </div>
  );
};

export default AboutPage;
