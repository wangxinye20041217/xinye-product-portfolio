import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import NeoCard from '../components/NeoCard';
import { ArrowUpRight } from 'lucide-react';

const PortfolioPage: React.FC = () => {
  const projects = [
    {
      title: "校园二手交易平台",
      category: "0-1 C端产品",
      desc: "负责从0到1创建校园二手交易平台，通过用户研究、PRD撰写、原型设计，并领导4人团队完成MVP的开发与迭代。",
      tags: ["用户研究", "PRD", "Figma", "领导力", "MVP"],
      link: "/portfolio/campus-trading", // Correct link to the detail page
      isCaseStudy: true
    },
    {
      title: "Lenovo Rebate 系统优化",
      category: "B端产品实习",
      desc: "负责内部Rebate报价系统的引导流程优化。通过数据分析识别用户流失节点，梳理操作路径并重构引导逻辑，有效提升了流程清晰度。",
      tags: ["B端产品", "流程优化", "数据分析"],
      link: "/portfolio/lenovo-rebate",
      isCaseStudy: true
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24 pb-32">
        <div className="text-center space-y-4">
            <SectionHeader title="我的作品集" bgColor="bg-yellow-300" />
            <p className="text-2xl font-bold text-gray-700 max-w-3xl mx-auto leading-relaxed">
                以下是我在产品管理、数据分析与AI应用方面的一些核心项目与实践沉淀。
            </p>
        </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, idx) => (
          <NeoCard key={idx} className="p-8 flex flex-col group">
            <div className="flex-grow space-y-4">
                <div className="flex justify-between items-start">
                    <span className="bg-black text-white px-3 py-1 text-sm font-black rounded-md">{proj.category}</span>
                    {proj.isCaseStudy && (
                        <span className="bg-pink-400 brutalist-border px-3 py-1 text-xs font-black text-white">CASE STUDY</span>
                    )}
                </div>
                <h3 className="text-3xl font-black leading-tight">{proj.title}</h3>
                <p className="text-gray-600 font-bold text-lg">{proj.desc}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                {proj.tags.map(tag => (
                    <span key={tag} className="bg-white brutalist-border px-3 py-1 text-sm font-bold rounded-md">{tag}</span>
                ))}
                </div>
            </div>
            <div className="pt-8 mt-auto">
                <Link to={proj.link} className={`flex items-center gap-3 w-full p-4 rounded-xl brutalist-border brutalist-shadow transition-all ${proj.isCaseStudy ? 'bg-blue-500 text-white brutalist-hover' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                    <span className="text-lg font-black">{proj.isCaseStudy ? '查看案例分析' : '暂无详细分析'}</span>
                    {proj.isCaseStudy && <ArrowUpRight className="w-6 h-6 ml-auto group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </Link>
            </div>
          </NeoCard>
        ))}
      </section>
    </div>
  );
};

export default PortfolioPage;
