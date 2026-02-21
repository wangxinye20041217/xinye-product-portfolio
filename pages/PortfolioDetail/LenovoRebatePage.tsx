import React from 'react';
import { Link } from 'react-router-dom';
import NeoCard from '../../components/NeoCard';
import { ArrowLeft, Users, BarChart, Settings, TestTube, TrendingUp, Lightbulb, ArrowRight } from 'lucide-react';

const LenovoRebatePage = () => {

    const funnelData = [
        { stage: '进入系统', rate: '100%' },
        { stage: '创建申请', rate: '82%' },
        { stage: '填写资料', rate: '55%' },
        { stage: '上传附件', rate: '41%' },
        { stage: '提交成功', rate: '39%' },
    ];

    const navItems = [
        { id: 'background', title: '项目背景' },
        { id: 'analysis', title: '漏斗分析' },
        { id: 'solution', title: '优化方案' },
        { id: 'test', title: 'A/B测试' },
        { id: 'result', title: '数据结果' },
        { id: 'reflection', title: '我的反思' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-16 pb-32">
            <Link to="/portfolio" className="inline-flex items-center gap-2 font-bold text-lg brutalist-border bg-white px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                返回作品集
            </Link>

            <section className="text-center py-16 bg-blue-100 brutalist-border rounded-2xl">
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4">Lenovo Rebate 系统优化</h1>
                <p className="text-2xl font-bold text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
                    一个通过数据分析与流程重构，提升内部B端系统核心转化率的优化案例。
                </p>
                <div className="flex gap-3 justify-center flex-wrap">
                    {['B端产品', '数据驱动', '流程优化', 'A/B测试', '用户体验'].map(tag => (
                        <span key={tag} className="bg-white brutalist-border px-3 py-1 text-sm font-black rounded-md">{tag}</span>
                    ))}
                </div>
            </section>
            
            <nav className="sticky top-8 z-20 bg-white/80 backdrop-blur-md brutalist-border rounded-full px-6 py-3 hidden md:flex items-center justify-center gap-6 max-w-4xl mx-auto">
                 {navItems.map(item => (
                    <a href={`#${item.id}`} key={item.id} className="text-lg font-bold hover:underline decoration-2">{item.title}</a>
                 ))}
            </nav>

            <section id="background" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><Users className="w-10 h-10 text-blue-500"/>项目背景与问题拆解</h2>
                <NeoCard className="p-8 grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">项目背景</h3>
                        <p className="text-lg text-gray-700">Lenovo内部的Rebate报价系统是销售人员申请返点的核心工具。然而，后台数据显示，用户从创建申请到成功提交的<span className="font-black">整体转化率仅为39%</span>，大量用户在流程中途放弃，导致效率低下与内部投诉。</p>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">问题拆解</h3>
                         <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                            <li><span className="font-bold">用户路径问题：</span>用户完成申请的核心路径是什么？主要流失发生在哪些步骤？</li>
                            <li><span className="font-bold">产品设计问题：</span>是否存在信息过载、字段难懂、或交互不友好的问题？</li>
                            <li><span className="font-bold">核心目标：</span>如何优化引导流程，降低用户理解成本，提升最终的提交成功率？</li>
                        </ul>
                    </div>
                </NeoCard>
            </section>
            
            <section id="analysis" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><BarChart className="w-10 h-10 text-green-500"/>数据漏斗分析</h2>
                <NeoCard className="p-8 space-y-6">
                     <h3 className="text-2xl font-bold text-center mb-6">原始用户申请流程漏斗</h3>
                    <div className="w-full overflow-x-auto">
                        <div className="flex items-end justify-center min-w-max">
                            {funnelData.map((item, index) => (
                                <React.Fragment key={index}>
                                    <div className="flex flex-col items-center w-40">
                                        <p className="font-black text-2xl">{item.rate}</p>
                                        <div style={{ height: `${parseInt(item.rate)}px`, width: '100%' }} className={`brutalist-border ${index === 0 ? 'bg-blue-400' : 'bg-blue-200'}`}></div>
                                        <p className="font-bold text-center mt-2">{item.stage}</p>
                                    </div>
                                    {index < funnelData.length - 1 && (
                                        <div className="self-center mb-8 mx-2">
                                            <ArrowRight className="w-6 h-6 text-gray-300"/>
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                    <div className="bg-yellow-100 brutalist-border p-6 rounded-lg text-center mt-8">
                        <p className="text-2xl font-black leading-snug">结论：超过 <span className="font-black text-red-500">50%</span> 的流失集中在<br/><span className="underline decoration-red-500 decoration-4">「填写资料」</span>与<span className="underline decoration-red-500 decoration-4">「上传附件」</span>两个步骤。</p>
                    </div>
                </NeoCard>
            </section>

            <section id="solution" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><Settings className="w-10 h-10 text-pink-500"/>优化方案</h2>
                <NeoCard className="p-8 grid md:grid-cols-3 gap-8">
                    <div className="bg-gray-100 brutalist-border p-6 rounded-lg space-y-2">
                        <h4 className="font-bold text-xl">1. 重构引导逻辑</h4>
                        <p className="text-gray-700">将长表单拆分为步骤式引导，每一步只要求用户完成一个核心任务，降低认知负荷。</p>
                    </div>
                     <div className="bg-gray-100 brutalist-border p-6 rounded-lg space-y-2">
                        <h4 className="font-bold text-xl">2. 优化字段提示</h4>
                        <p className="text-gray-700">为复杂或易混淆的字段增加内联提示(inline help text)与填写示例，减少用户猜测。</p>
                    </div>
                     <div className="bg-gray-100 brutalist-border p-6 rounded-lg space-y-2">
                        <h4 className="font-bold text-xl">3. 简化附件上传</h4>
                        <p className="text-gray-700">提供更清晰的附件要求说明，并增加拖拽上传功能，优化交互体验。</p>
                    </div>
                </NeoCard>
            </section>

             <section id="test" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><TestTube className="w-10 h-10 text-purple-500"/>A/B 测试设计</h2>
                 <NeoCard className="p-8 grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">实验设计</h3>
                        <ul className="text-lg text-gray-700 space-y-3">
                            <li><span className="font-bold">对照组 (Control):</span> 维持原有申请流程不变。</li>
                            <li><span className="font-bold">实验组 (Variant):</span> 应用上述三项优化方案的新流程。</li>
                            <li><span className="font-bold">测试周期:</span> 2周。</li>
                            <li><span className="font-bold">样本量:</span> 600+ 内部销售人员。</li>
                        </ul>
                    </div>
                     <div>
                        <h3 className="text-2xl font-bold mb-4">成功标准</h3>
                        <ul className="text-lg text-gray-700 space-y-3">
                            <li><span className="font-bold text-green-600">主要指标：</span>提交成功率提升 ≥ <span className="font-black">10%</span>。</li>
                            <li><span className="font-bold">次要指标：</span>客服关于此流程的投诉量下降 ≥ <span className="font-black">30%</span>。</li>
                        </ul>
                    </div>
                 </NeoCard>
            </section>

            <section id="result" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><TrendingUp className="w-10 h-10 text-yellow-500"/>数据结果</h2>
                <NeoCard className="p-8 flex items-center justify-center text-center bg-green-100">
                    <div>
                        <p className="text-2xl font-bold text-gray-700">实验结束后，实验组的</p>
                        <p className="text-8xl font-black my-4">提交成功率</p>
                        <p className="text-2xl font-bold text-gray-700">从 <span className="font-black text-red-500 text-3xl">39%</span> 提升至 <span className="font-black text-green-600 text-3xl">52%</span>，<br/>净提升 <span className="font-black text-green-600 text-3xl">+13pp</span>，显著超出预期目标。</p>
                    </div>
                </NeoCard>
            </section>

            <section id="reflection" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><Lightbulb className="w-10 h-10 text-orange-500"/>我的反思</h2>
                <NeoCard className="p-8">
                    <ul className="space-y-4 text-lg font-bold text-gray-800">
                        <li className="flex gap-4 items-start">
                            <span className="brutalist-border bg-black text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-black">1</span>
                            <span><span className="font-black">定量与定性结合：</span>初期只关注了数据漏斗，但如果能结合对流失用户的访谈，或许能更早地洞察到“字段难懂”这类定性问题。</span>
                        </li>
                        <li className="flex gap-4 items-start">
                            <span className="brutalist-border bg-black text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-black">2</span>
                             <span><span className="font-black">B端体验的重要性：</span>B端产品同样需要关注用户体验。流程的顺畅度直接影响内部员工的工作效率，也是产品价值的一部分。</span>
                        </li>
                         <li className="flex gap-4 items-start">
                            <span className="brutalist-border bg-black text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-black">3</span>
                             <span><span className="font-black">MVP的边界思考：</span>本次优化作为一次迭代是成功的。但从长远看，需要思考是否能通过技术手段（如数据预填写、OCR识别）彻底重构，而非仅优化现有流程。</span>
                        </li>
                    </ul>
                </NeoCard>
            </section>

        </div>
    );
};

export default LenovoRebatePage;
