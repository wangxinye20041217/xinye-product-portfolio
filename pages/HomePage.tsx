import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Briefcase } from 'lucide-react';
import NeoCard from '../components/NeoCard';

const HomePage: React.FC = () => {

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-32 pb-20 pt-32">

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 text-left">
          <h1 className="text-8xl font-black tracking-tighter mb-4">汪欣晔</h1>
          <p className="inline-block bg-yellow-400 brutalist-border px-4 py-2 text-2xl font-black uppercase tracking-widest brutalist-shadow-sm mb-8">
            产品经理 (求职中)
          </p>
          <p className="text-2xl font-bold text-gray-700 max-w-3xl leading-relaxed mb-12">
            一个拥有数学与AI背景的产品思考者，专注于交付以用户为中心的解决方案与可衡量的商业价值。
          </p>
          <div className="flex gap-6">
            <Link to="/resume" className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl brutalist-shadow brutalist-hover brutalist-active transition-all group">
              <Briefcase className="w-6 h-6" />
              <span className="text-xl font-bold">查看项目</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
            <a href="/XINYE_WANG_PM_Resume.pdf" download className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl brutalist-shadow brutalist-border brutalist-hover brutalist-active transition-all group">
              <Download className="w-6 h-6" />
              <span className="text-xl font-bold">下载简历</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-4 flex items-center justify-center">
            <div className="w-80 h-80 relative">
                <div className="absolute inset-0 bg-pink-300 rounded-full transform translate-x-4 translate-y-4 brutalist-border"></div>
                <div className="relative w-full h-full brutalist-border rounded-full bg-white overflow-hidden p-2">
                    <img 
                        src="https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=Create%20a%20flat%20vector%20cartoon%20portrait%20of%20an%20Asian%20young%20man%20with%20short%20black%20hair%20and%20glasses.%20Round%20face%2C%20soft%20facial%20features%2C%20neutral%20expression.%20Minimalist%20illustration%20style%2C%20clean%20black%20outlines%2C%20soft%20gradient%20shading.%20Wearing%20a%20black%20shirt.%20Large%20head%2C%20simplified%20body%20proportions.%20Warm%20pastel%20background.%20Cute%20but%20professional%20UI%20avatar%20style.&image_size=square_hd"
                        alt="XinYe Wang Avatar"
                        className="w-full h-full object-cover rounded-full"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Core Achievements Section */}
      <section className="space-y-12">
          <h2 className="text-5xl font-black tracking-tighter text-center">核心成果</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-blue-100 brutalist-border rounded-2xl p-8 text-center">
                  <h3 className="text-6xl font-black mb-2">15%</h3>
                  <p className="text-xl font-bold text-gray-700">用户参与度增长</p>
              </div>
              <div className="bg-green-100 brutalist-border rounded-2xl p-8 text-center">
                  <h3 className="text-6xl font-black mb-2">25%</h3>
                  <p className="text-xl font-bold text-gray-700">数据可用性提升</p>
              </div>
              <div className="bg-pink-100 brutalist-border rounded-2xl p-8 text-center">
                  <h3 className="text-6xl font-black mb-2">1</h3>
                  <p className="text-xl font-bold text-gray-700">0到1产品发布</p>
              </div>
          </div>
      </section>

      {/* Featured Projects Section */}
      <section className="space-y-12">
        <h2 className="text-5xl font-black tracking-tighter text-center">代表项目</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <NeoCard className="p-8 bg-gray-50 text-left">
                <h3 className="text-3xl font-black mb-4">创始人 & 产品经理 | 校园二手交易平台</h3>
                <p className="text-lg text-gray-600 mb-6">主导校园二手交易平台的0到1创建，负责用户研究（20+次访谈）、PRD撰写、Figma原型设计及跨职能团队管理。</p>
                <div className="flex flex-wrap gap-3 mb-6">
                    <span className="bg-white brutalist-border px-3 py-1 text-sm font-bold">0到1</span>
                    <span className="bg-white brutalist-border px-3 py-1 text-sm font-bold">用户研究</span>
                    <span className="bg-white brutalist-border px-3 py-1 text-sm font-bold">原型设计</span>
                </div>
                <Link to="/resume" className="font-bold underline decoration-2">查看详情 →</Link>
            </NeoCard>
            <NeoCard className="p-8 bg-gray-50 text-left">
                <h3 className="text-3xl font-black mb-4">PM Intern – Rebate System Optimization</h3>
                <p className="text-lg text-gray-600 mb-6">负责内部rebate报价系统的引导流程优化。通过数据分析识别用户流失节点，梳理操作路径并重构引导逻辑，有效提升了流程清晰度。上线后持续监测数据并参与优化复盘。</p>
                 <div className="flex flex-wrap gap-3 mb-6">
                    <span className="bg-white brutalist-border px-3 py-1 text-sm font-bold">B端系统</span>
                    <span className="bg-white brutalist-border px-3 py-1 text-sm font-bold">流程优化</span>
                    <span className="bg-white brutalist-border px-3 py-1 text-sm font-bold">数据分析</span>
                </div>
                <Link to="/resume" className="font-bold underline decoration-2">查看详情 →</Link>
            </NeoCard>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="max-w-4xl mx-auto">
         <NeoCard className="p-8 bg-white flex flex-col justify-start text-left">
          <div>
            <h3 className="text-3xl font-black tracking-tighter mb-8">我的产品方法论</h3>
          </div>
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <h4 className="font-bold text-xl mb-2">1. 定义与拆解</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>用户中心的问题定义</li>
                  <li>竞品分析</li>
                  <li>PRD与功能优先级排序</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2">2. 验证与分析</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>搭建KPI仪表盘 (SQL)</li>
                  <li>假设验证 (A/B测试)</li>
                  <li>数据驱动决策</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2">3. 设计与原型</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>用户流程图</li>
                  <li>可交互原型 (Figma)</li>
                  <li>用户中心设计原则</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2">4. 协作与迭代</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>连接技术与业务团队</li>
                  <li>敏捷开发循环</li>
                  <li>持续反馈与优化</li>
                </ul>
              </div>
            </div>
          </div>
        </NeoCard>
      </section>
    </div>
  );
};

export default HomePage;
