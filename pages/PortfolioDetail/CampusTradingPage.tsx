import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import NeoCard from '../../components/NeoCard';
import { ArrowLeft, ChevronsDown, Users, Target, ClipboardList, BarChart2, DollarSign, Lightbulb, ChevronDown, ArrowRight } from 'lucide-react';

const prdContent = {
    background: (
        <div className="space-y-4 text-gray-800 text-lg">
            <p><strong>1.1 项目背景：</strong> 校园内的二手交易需求旺盛（教材、家具、电子产品），但现有交易渠道（微信群、论坛）存在信息混乱、搜索低效、信任缺失等问题。</p>
            <p><strong>1.2 项目目标：</strong> 打造一个专为NYU及周边学生设计的、安全、高效的社区二手交易平台，解决信息不对称与信任问题，提升交易成功率。</p>
        </div>
    ),
    userPersona: (
         <div className="space-y-4 text-gray-800 text-lg">
            <p><strong>2.1 卖家 (Seller Persona):</strong> 即将毕业或搬家的学生，希望快速、方便地处理掉不再需要的物品，对价格敏感度中等，但对交易效率和安全性要求高。</p>
            <p><strong>2.2 买家 (Buyer Persona):</strong> 新生或在校生，希望以较低成本获取所需物品（尤其是教材），对价格敏感度高，注重商品信息的真实性和搜索的便捷性。</p>
        </div>
    ),
    coreFeatures: (
         <div className="space-y-6 text-gray-800 text-lg">
            <div>
                <h4 className="font-bold text-xl mb-2">3.1 用户端功能 (MVP)</h4>
                <ul className="list-decimal list-inside space-y-2">
                    <li><strong>商品浏览与搜索：</strong>支持分类浏览、关键词搜索、按课程代码搜书。</li>
                    <li><strong>商品发布：</strong>简化发布流程，支持图片上传、价格、描述、交易地点等。</li>
                    <li><strong>站内私信：</strong>为买卖双方提供一个安全的沟通渠道，支持发送基本文本与图片。</li>
                    <li><strong>用户认证：</strong>基于NYU邮箱的实名认证，构建社区信任基础。</li>
                </ul>
            </div>
             <div>
                <h4 className="font-bold text-xl mb-2">3.2 管理端功能 (后台)</h4>
                <ul className="list-decimal list-inside space-y-2">
                    <li><strong>用户管理：</strong>查看用户信息、处理认证请求。</li>
                    <li><strong>内容审核：</strong>审核、下架违规商品与信息。</li>
                    <li><strong>数据看板：</strong>监控核心KPI（DAU、发布数、交易数等）。</li>
                </ul>
            </div>
        </div>
    ),
    userFlow: (
        <div>
            <p className="text-lg text-gray-800">（此处为Figma绘制的用户流程图，展示从“浏览商品”到“完成交易”的完整路径。）</p>
        </div>
    ),
    dataTable: (
        <div className="space-y-4 text-lg">
            <pre className="bg-gray-100 brutalist-border p-4 rounded-lg overflow-x-auto"><code>
{`-- 用户表 (users)
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    nickname VARCHAR(255),
    nyu_email VARCHAR(255) UNIQUE NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_verified BOOLEAN DEFAULT FALSE
);

-- 商品表 (listings)
CREATE TABLE listings (
    listing_id INT PRIMARY KEY AUTO_INCREMENT,
    seller_id INT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    category VARCHAR(100),
    course_code VARCHAR(100),
    status ENUM('available', 'sold') DEFAULT 'available',
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(user_id)
);
`}
            </code></pre>
        </div>
    ),
    riskControl: (
         <div className="space-y-4 text-gray-800 text-lg">
            <p><strong>6.1 身份认证风险：</strong>强制用户通过NYU邮箱进行认证，确保社区纯粹性。</p>
            <p><strong>6.2 交易欺诈风险：</strong>引入举报机制，用户可举报可疑商品或用户。后台人工介入处理。</p>
             <p><strong>6.3 内容违规风险：</strong>设置关键词过滤，并结合用户举报与人工审核，处理违禁品发布。</p>
        </div>
    ),
    kpiDesign: (
         <div className="space-y-4 text-gray-800 text-lg">
            <p><strong>7.1 北极星指标：</strong>成功交易次数。</p>
            <p><strong>7.2 核心过程指标：</strong>DAU/MAU、7日/30日留存率、商品发布数、搜索-私信转化率。</p>
            <p><strong>7.3 社区健康指标：</strong>举报率、举报处理时长。</p>
        </div>
    ),
    growthStrategy: (
        <div className="space-y-4 text-gray-800 text-lg">
            <p><strong>8.1 冷启动：</strong>利用NYU各大课程微信群、学生社团进行种子用户邀请。与CSSA等学生组织合作宣传。</p>
            <p><strong>8.2 增长飞轮：</strong>更多卖家发布优质商品 → 吸引更多买家 → 形成网络效应 → 更多卖家愿意入驻。</p>
        </div>
    ),
    profitModel: (
         <div className="space-y-4 text-gray-800 text-lg">
            <p><strong>9.1 早期（0-6个月）：</strong>完全免费，专注于用户增长和产品打磨。</p>
            <p><strong>9.2 中期（6-12个月）：</strong>推出付费的“推广置顶”功能，为卖家提供更多曝光。</p>
            <p><strong>9.3 长期（12个月后）：</strong>考虑引入平台担保交易，抽取3-5%的交易佣金作为服务费。</p>
        </div>
    ),
};

const prdSectionsData = [
    { title: '1. 背景与目标', content: prdContent.background },
    { title: '2. 用户画像', content: prdContent.userPersona },
    { title: '3. 核心功能 (用户端 + 管理端)', content: prdContent.coreFeatures },
    { title: '4. 用户流程', content: prdContent.userFlow },
    { title: '5. 数据表设计', content: prdContent.dataTable },
    { title: '6. 风险与风控', content: prdContent.riskControl },
    { title: '7. KPI 设计', content: prdContent.kpiDesign },
    { title: '8. 冷启动与增长策略', content: prdContent.growthStrategy },
    { title: '9. 盈利模式', content: prdContent.profitModel },
];

const CampusTradingPage = () => {
    const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
        '1. 背景与目标': true, // Default open
    });

    const toggleSection = (section: string) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const navItems = [
        { id: 'background', title: '项目背景' },
        { id: 'thinking', title: '产品思考' },
        { id: 'prd', title: '完整PRD' },
        { id: 'data-growth', title: '数据与增长' },
        { id: 'business-model', title: '商业模式' },
        { id: 'reflection', title: '我的反思' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-16 pb-32">
            <Link to="/portfolio" className="inline-flex items-center gap-2 font-bold text-lg brutalist-border bg-white px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                返回作品集
            </Link>

            <section className="text-center py-16 bg-yellow-100 brutalist-border rounded-2xl">
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4">NYU & 周边住户二手交易小程序</h1>
                <p className="text-2xl font-bold text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
                    一个解决校园二手交易信任与信息分散问题的社区级平台。
                </p>
                <div className="flex gap-3 justify-center flex-wrap mb-8">
                    {['0-1 产品', 'C 端', '社区交易', '微信小程序', '数据驱动'].map(tag => (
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
                <h2 className="text-4xl font-black flex items-center gap-4"><Users className="w-10 h-10 text-blue-500"/>项目背景与机会</h2>
                <NeoCard className="p-8 grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">用户真实痛点</h3>
                        <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                            <li>微信群信息流混乱，关键信息被快速淹没。</li>
                            <li>缺乏有效搜索，找特定物品（如教科书）效率极低。</li>
                            <li>匿名交易为主，缺乏信任基础，易产生纠纷。</li>
                            <li>线下交易约定流程繁琐，存在人身安全隐患。</li>
                        </ul>
                    </div>
                    <div className="bg-blue-100 brutalist-border rounded-lg p-6 flex items-center justify-center">
                        <p className="text-2xl font-black text-center leading-snug">核心是解决 C 端交易场景下的<br/><span className="underline decoration-pink-500 decoration-4">信息效率</span> 与 <span className="underline decoration-green-500 decoration-4">信任构建</span>问题。</p>
                    </div>
                </NeoCard>
            </section>
            
            <section id="thinking" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><Target className="w-10 h-10 text-green-500"/>我的产品思考</h2>
                <NeoCard className="p-8 space-y-6">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">问题拆解</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="bg-gray-100 brutalist-border p-4 rounded-lg"><strong>信息分发效率：</strong>如何让供需精准匹配？</div>
                            <div className="bg-gray-100 brutalist-border p-4 rounded-lg"><strong>交易信任问题：</strong>如何建立社区内的信任机制？</div>
                            <div className="bg-gray-100 brutalist-border p-4 rounded-lg"><strong>搜索精度问题：</strong>如何满足用户找特定商品的需求？</div>
                            <div className="bg-gray-100 brutalist-border p-4 rounded-lg"><strong>社区限定机制：</strong>如何确保平台服务的核心用户是学生？</div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">MVP 范围与成功指标</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="space-y-2">
                                <h4 className="font-bold text-lg">核心变量识别：</h4>
                                <p className="text-gray-700">将 <span className="font-bold">“发布商品的便捷性”</span> 和 <span className="font-bold">“搜索结果的准确性”</span> 作为核心优化变量。</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-bold text-lg">MVP 范围定义：</h4>
                                <p className="text-gray-700">核心功能圈定在：商品发布、分类浏览、关键词搜索、站内私信。</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-bold text-lg">成功指标设定 (冷启动期)：</h4>
                                <ul className="text-gray-700 list-disc list-inside">
                                    <li>注册用户数 ≥ <span className="font-bold">500</span></li>
                                    <li>有效发布商品数 ≥ <span className="font-bold">200</span></li>
                                    <li>7日留存率 ≥ <span className="font-bold">25%</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </NeoCard>
            </section>

            <section id="prd" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><ClipboardList className="w-10 h-10 text-pink-500"/>完整 PRD (产品需求文档)</h2>
                <div className="space-y-4">
                    {prdSectionsData.map((section, index) => (
                        <NeoCard key={index} className="p-4">
                            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection(section.title)}>
                                <h3 className="text-2xl font-black">{section.title}</h3>
                                <div className="brutalist-border bg-white rounded-md p-1">
                                    <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${openSections[section.title] ? 'rotate-180' : ''}`} />
                                </div>
                            </div>
                            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openSections[section.title] ? 'max-h-screen pt-6' : 'max-h-0'}`}>
                                {section.content}
                            </div>
                        </NeoCard>
                    ))}
                </div>
            </section>

             <section id="data-growth" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><BarChart2 className="w-10 h-10 text-purple-500"/>数据与增长策略</h2>
                 <NeoCard className="p-8">
                     <div className="grid md:grid-cols-2 gap-8">
                         <div>
                             <h3 className="text-2xl font-bold mb-4">核心监控指标</h3>
                             <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                                 <li><span className="font-bold">搜索 → 私信转化率：</span>衡量信息匹配效率。</li>
                                 <li><span className="font-bold">DAU/MAU：</span>衡量用户活跃度与粘性。</li>
                                 <li><span className="font-bold">7日留存率：</span>衡量产品长期价值。</li>
                                 <li><span className="font-bold">举报率/处理时长：</span>衡量社区健康度。</li>
                             </ul>
                         </div>
                         <div>
                             <h3 className="text-2xl font-bold mb-4">增长策略亮点</h3>
                             <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                                  <li><span className="font-bold">差异化搜索：</span>支持按课程代码搜索教材，精准切入学生刚需场景。</li>
                                  <li><span className="font-bold">社群冷启动：</span>利用学生社团、课程群进行第一波用户邀请，建立初始信任。</li>
                                  <li><span className="font-bold">运营活动：</span>定期举办“宿舍清理周”“毕业季甩卖”等主题活动，刺激供给与活跃。</li>
                             </ul>
                         </div>
                     </div>
                 </NeoCard>
            </section>

            <section id="business-model" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><DollarSign className="w-10 h-10 text-yellow-500"/>商业模式设计</h2>
                <NeoCard className="p-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
                        <div className="flex-1 space-y-2">
                             <div className="bg-gray-100 brutalist-border rounded-lg p-3 font-bold text-lg">冷启动期</div>
                             <p className="text-gray-600 mt-2">完全免费，聚焦用户增长与社区氛围构建。</p>
                        </div>
                        <ArrowRight className="w-8 h-8 text-gray-300 hidden md:block" />
                        <div className="flex-1 space-y-2">
                             <div className="bg-gray-100 brutalist-border rounded-lg p-3 font-bold text-lg">早期变现</div>
                             <p className="text-gray-600 mt-2">推出付费“推广置顶”功能，验证付费意愿。</p>
                        </div>
                        <ArrowRight className="w-8 h-8 text-gray-300 hidden md:block" />
                        <div className="flex-1 space-y-2">
                             <div className="bg-gray-100 brutalist-border rounded-lg p-3 font-bold text-lg">中期抽佣</div>
                             <p className="text-gray-600 mt-2">引入平台担保交易，抽取小额服务费。</p>
                        </div>
                         <ArrowRight className="w-8 h-8 text-gray-300 hidden md:block" />
                        <div className="flex-1 space-y-2">
                             <div className="bg-gray-100 brutalist-border rounded-lg p-3 font-bold text-lg">长期扩展</div>
                             <p className="text-gray-600 mt-2">拓展至租房、票务等校园高价值服务。</p>
                        </div>
                    </div>
                </NeoCard>
            </section>

            <section id="reflection" className="space-y-8 scroll-mt-24">
                <h2 className="text-4xl font-black flex items-center gap-4"><Lightbulb className="w-10 h-10 text-orange-500"/>我的反思与提升</h2>
                <NeoCard className="p-8">
                    <ul className="space-y-4 text-lg font-bold text-gray-800">
                        <li className="flex gap-4 items-start">
                            <span className="brutalist-border bg-black text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-black">1</span>
                            <span><span className="font-black">更早进行用户访谈：</span>如果重来一次，我会在画第一个原型前，就完成至少10次以上的深度用户访谈，确保需求定义的准确性。</span>
                        </li>
                        <li className="flex gap-4 items-start">
                            <span className="brutalist-border bg-black text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-black">2</span>
                             <span><span className="font-black">更早定义北极星指标：</span>项目初期我们关注了太多指标，应该更早确立“成功交易次数”为北极星指标，统一团队目标。</span>
                        </li>
                         <li className="flex gap-4 items-start">
                            <span className="brutalist-border bg-black text-white rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-black">3</span>
                             <span><span className="font-black">更细化信任与风控系统：</span>MVP阶段对风控考虑不足。应早期就引入学生身份验证和交易评价体系，以构建长期信任。</span>
                        </li>
                    </ul>
                </NeoCard>
            </section>

        </div>
    );
};

export default CampusTradingPage;
