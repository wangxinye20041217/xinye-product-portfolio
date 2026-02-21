import React from 'react';
import SectionHeader from '../components/SectionHeader';
import NeoCard from '../components/NeoCard';
import { Briefcase, GraduationCap, Download, Layers, CheckCircle2, Award } from 'lucide-react';

const ResumePage: React.FC = () => {
  const experiences = [
    {
        title: "Customer Feedback Sentiment Analysis Tool",
        company: "个人AI项目",
        period: "May 2025 – Aug 2025",
        desc: "构建NLP情感分析模型，将分类准确率提升20%，并搭建了支持产品决策的可视化仪表盘。",
        tags: ["NLP", "数据可视化", "个人项目"],
        color: "bg-indigo-100"
    },
    {
        title: "Social Media Content Analysis",
        company: "Capstone毕业设计",
        period: "Jan 2025 – Apr 2025",
        desc: "搭建Python数据分析管道，通过可视化仪表盘验证内容策略的有效性，提升分析效率。",
        tags: ["数据管道", "内容分析", "毕业设计"],
        color: "bg-purple-100"
    },
    {
      title: "Product Manager Intern",
      company: "Lenovo – Rebate System Optimization",
      period: "May 2024 – Sep 2024",
      desc: "负责内部 Rebate 报价系统的引导流程优化。通过数据分析识别用户流失节点，梳理操作路径并重构引导逻辑，有效提升了流程清晰度。",
      tags: ["B端产品", "流程优化", "数据分析"],
      color: "bg-blue-100"
    },
    {
      title: "Founder & Product Manager",
      company: "校园二手交易平台",
      period: "Mar 2024 – Jun 2024",
      desc: "0-1创建校园二手交易平台，负责用户研究(20+访谈)、PRD撰写、Figma原型设计，并领导4人团队完成MVP。",
      tags: ["0-1产品", "用户研究", "领导力"],
      color: "bg-yellow-100"
    },
    {
      title: "Data Strategy Intern",
      company: "NYU Research Lab",
      period: "Sep 2023 – Dec 2023",
      desc: "主导优化数据标注流程与工具设计。通过引入质量检测机制，将数据可用性提升25%，标注错误率降低15%，并最终贡献了10%的模型准确率提升。",
      tags: ["数据策略", "工具设计", "AI/ML"],
      color: "bg-green-100"
    },
    {
      title: "Creator – Quantitative Trading Algorithm",
      company: "个人量化项目",
      period: "Sep 2022 – Dec 2022",
      desc: "独立构建基于机器学习的交易策略原型，完成历史数据回测与模型优化，探索预测能力边界。",
      tags: ["量化交易", "机器学习", "Python"],
      color: "bg-pink-100"
    }
  ];

  const productSkills = ["PRD Writing", "User Research", "Journey Mapping", "Competitive Analysis", "Feature Prioritization", "KPI Definition", "A/B Testing", "SQL", "Funnel Analysis", "Dashboard Design", "Wireframing", "Prototyping (Figma)", "Usability Testing"];
  const techSkills = ["Python", "REST API Understanding", "Database Basics (PostgreSQL / MySQL)", "React Fundamentals", "Agile / Scrum", "Jira", "Confluence", "Git"];


  return (
    <div className="max-w-6xl mx-auto px-6 py-20 space-y-24 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h2 className="text-5xl font-black tracking-tighter">XinYe Wang</h2>
          <p className="text-xl font-bold text-gray-600 mt-4 max-w-2xl">
            Aspiring Product Manager with a strong foundation in AI/ML applications and data-driven decision making. Experienced in bridging technical and business teams to deliver measurable improvements.
          </p>
        </div>
        <a href="/XINYE_WANG_PM_Resume.pdf" download className="bg-black text-white brutalist-border brutalist-shadow brutalist-hover brutalist-active px-8 py-4 rounded-2xl font-black flex items-center gap-3 text-lg flex-shrink-0">
          <Download className="w-6 h-6" />
          下载简历
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Education & Skills */}
        <div className="lg:col-span-4 space-y-12">
          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-pink-400 brutalist-border p-2 rounded-lg text-white"><GraduationCap className="w-6 h-6" /></div>
              <h3 className="text-2xl font-black italic">教育背景</h3>
            </div>
            <NeoCard className="p-6 space-y-2">
              <h4 className="text-xl font-black text-blue-600">New York University</h4>
              <p className="font-bold">B.S. in Mathematics, Minor in CS</p>
              <p className="text-gray-500 font-bold text-sm">Tandon School of Engineering | Class of 2027</p>
            </NeoCard>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-400 brutalist-border p-2 rounded-lg"><Layers className="w-6 h-6" /></div>
              <h3 className="text-2xl font-black italic">产品与数据技能</h3>
            </div>
            <NeoCard className="p-6">
                <div className="flex flex-wrap gap-3">
                    {productSkills.map(tag => (
                        <span key={tag} className="bg-white brutalist-border px-3 py-1 text-sm font-bold rounded-md">{tag}</span>
                    ))}
                </div>
            </NeoCard>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-400 brutalist-border p-2 rounded-lg text-white"><Award className="w-6 h-6" /></div>
              <h3 className="text-2xl font-black italic">技术与工具集</h3>
            </div>
            <NeoCard className="p-6">
                <div className="flex flex-wrap gap-3">
                    {techSkills.map(tag => (
                        <span key={tag} className="bg-white brutalist-border px-3 py-1 text-sm font-bold rounded-md">{tag}</span>
                    ))}
                </div>
            </NeoCard>
          </section>
        </div>

        {/* Right Column: Experience & Projects */}
        <div className="lg:col-span-8 space-y-12">
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="bg-green-400 brutalist-border p-2 rounded-lg text-white"><Briefcase className="w-6 h-6" /></div>
              <h3 className="text-2xl font-black italic">项目与实习经历</h3>
            </div>
            
            <div className="space-y-10 relative before:content-[''] before:absolute before:left-4 before:top-4 before:bottom-4 before:w-1 before:bg-gray-200 before:border-l-2 before:border-dashed before:border-gray-300">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative pl-12">
                  <div className={`absolute left-0 top-1 w-8 h-8 rounded-full brutalist-border z-10 flex items-center justify-center font-black ${idx === 0 ? 'bg-black text-white' : 'bg-white text-black'}`}>
                    {idx + 1}
                  </div>
                  <NeoCard className={`p-6 ${exp.color}`}>
                    <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                      <div>
                        <h4 className="text-xl font-black">{exp.title}</h4>
                        <p className="text-md font-bold opacity-70">{exp.company}</p>
                      </div>
                      <span className="bg-white brutalist-border px-3 py-1 font-black rounded-lg text-xs flex-shrink-0">{exp.period}</span>
                    </div>
                    <p className="text-md font-medium mb-4 text-gray-800 leading-relaxed">{exp.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span key={tag} className="bg-black text-white px-3 py-1 text-xs font-black rounded-md">{tag}</span>
                      ))}
                    </div>
                  </NeoCard>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
