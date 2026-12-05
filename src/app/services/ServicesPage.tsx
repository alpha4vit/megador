'use client';

import Link from 'next/link';
import {useState} from 'react';
import {
    ArrowRight, BadgeCheck, Check, ClipboardCheck, Cog, CreditCard,
    FileText, PackageSearch, PhoneCall, SearchCheck, ShieldCheck, Wrench,
    type LucideIcon,
} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Section} from '@/components/ui/section';
import {Container} from '@/components/ui/container';
import ProcessMap, {type Step} from '@/components/features/process-map';
import {SplitPortfolio, type Project} from '@/components/features/split-portfolio';
import {useFeedbackModal} from '@/contexts/FeedbackModalContext';
import {useSiteData} from '@/contexts/SiteDataContext';
import {formatPrice, projectTitle, type ProjectSection} from '@/data/types';

const HERO_IMAGE = '/main/webp/main-preview.webp';

const SERVICE_PROJECT_SECTIONS: ProjectSection[] = ['sectional', 'sliding', 'swing', 'barriers', 'roller-gates'];

const heroBadges = [
    'Оригинальные комплектующие',
    'Официальные акты и расчёт ущерба для страховых',
    'Гарантия на работы',
];

interface ServiceDirection {
    icon: LucideIcon;
    title: string;
    description: string;
    cta: string;
}

const serviceDirections: ServiceDirection[] = [
    {
        icon: Wrench,
        title: 'Ремонт механических узлов',
        description: 'Замена оборванных тросов, барабанов, роликов, торсионных пружин и пружин растяжения. Рихтовка направляющих и замена повреждённых сэндвич-панелей.',
        cta: 'Заказать ремонт',
    },
    {
        icon: Cog,
        title: 'Диагностика и настройка автоматики',
        description: 'Ремонт и перепрограммирование блоков управления, замена фотоэлементов безопасности, настройка конечных положений и запись пультов ALUTECH, Nice, BFT.',
        cta: 'Вызвать мастера',
    },
    {
        icon: PackageSearch,
        title: 'Оригинальные запчасти и оценка для страховых',
        description: 'Прямые поставки комплектующих с заводов-производителей, официальная дефектовка и оформление актов расчёта ущерба для страховых компаний.',
        cta: 'Подобрать запчасти',
    },
    {
        icon: ClipboardCheck,
        title: 'Плановое техническое обслуживание',
        description: 'Регулярная диагностика, смазка и регулировка ворот и шлагбаумов для частных домов, паркингов и складских комплексов.',
        cta: 'Заказать ТО',
    },
];

const processSteps: Step[] = [
    {
        icon: PhoneCall,
        time: '1–2 дня',
        title: 'Выезд и диагностика',
        description: 'Осмотр на объекте, выявление неисправности и точный расчёт стоимости работ и запчастей',
    },
    {
        icon: PackageSearch,
        time: '5–10 дней',
        title: 'Подбор запчастей',
        description: 'Заказ оригинальных комплектующих у производителя или выдача со склада в день обращения',
    },
    {
        icon: Wrench,
        time: '1 день',
        title: 'Ремонт и настройка',
        description: 'Замена узлов, балансировка полотна, регулировка пружин и тестирование электроники',
    },
    {
        icon: CreditCard,
        time: 'По факту',
        title: 'Приёмка и оплата',
        description: 'Проверка работы во всех режимах, гарантия и удобная оплата — наличными или безналом',
    },
];

interface TroubleshootingItem {
    symptom: string;
    solution: string;
}

const troubleshootingTabs: {id: string; label: string; items: TroubleshootingItem[]}[] = [
    {
        id: 'mechanical',
        label: 'Механические неисправности',
        items: [
            {
                symptom: 'Тяжёлый ход, скрип или шум при движении',
                solution: 'Загрязнение или деформация направляющих, разбалансировка пружин — требуется чистка, смазка, рихтовка или регулировка тросов.',
            },
            {
                symptom: 'Обрыв троса, повреждение вала или пружин',
                solution: 'Износ или перегрузка; требуется срочная замена узлов мастером для безопасной эксплуатации.',
            },
        ],
    },
    {
        id: 'electronics',
        label: 'Сбои электроники и автоматики',
        items: [
            {
                symptom: 'Привод двигает ворота рывками',
                solution: 'Сбой блока управления; необходима диагностика и перепрограммирование платы.',
            },
            {
                symptom: 'Ворота открываются, но не закрываются',
                solution: 'Неисправность или обрыв линии фотоэлементов; требуется проверка цепи или замена датчиков.',
            },
            {
                symptom: 'Привод не реагирует на пульт / упала дальность',
                solution: 'Если замена батарейки не помогла — диагностика радиоприёмника или перепрошивка пульта.',
            },
        ],
    },
];

export default function ServicesPage() {
    const {openModal} = useFeedbackModal();
    const {projects, hydrated} = useSiteData();
    const [activeTab, setActiveTab] = useState(troubleshootingTabs[0].id);

    const consultationCta = (context: string) => () =>
        openModal({
            scope: 'consultation',
            title: context,
            subtitle: 'Оставьте контакты — специалист перезвонит и согласует удобное время выезда',
        });

    const heroCta = consultationCta('[Страница Услуги — Вызов мастера]');
    const activeTroubleshooting = troubleshootingTabs.find((t) => t.id === activeTab) ?? troubleshootingTabs[0];

    const repairProjects: Project[] = SERVICE_PROJECT_SECTIONS
        .flatMap((section) => projects.filter((p) => p.section === section))
        .slice(0, 6)
        .map((item, index) => ({
            id: index + 1,
            title: projectTitle(item),
            location: item.location,
            material: item.series ? `Серия ${item.series}, цвет ${item.color}` : '',
            automation: item.automation,
            installationTime: item.timeline,
            priceRange: formatPrice(item),
            description: item.description || `Проект: ${projectTitle(item)}. Профессиональная установка с гарантией.`,
            image: item.images[0],
        }));

    return (
        <>
            {/* Hero Section — same layout as catalog/service pages */}
            <Section className="bg-zinc-950 lg:bg-transparent !pt-0 lg:!pt-12 pb-12 sm:pb-16 p-0 lg:p-default relative">
                <Container size="xl"
                           className="bg-zinc-950 lg:bg-transparent !pt-0 lg:!pt-0 px-0 lg:px-default relative w-full max-w-full">
                    <div className="w-full max-w-[1200px] mx-auto relative lg:px-6">
                        <div
                            className="relative -mx-4 px-6 py-8 sm:-mx-6 sm:p-8 lg:mx-0 lg:p-0 rounded-none sm:rounded-2xl lg:bg-transparent grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch text-white lg:text-gray-900 bg-white">

                            {/* Mobile backdrop image */}
                            <img draggable={false}
                                src={HERO_IMAGE}
                                className="absolute inset-0 object-cover opacity-60 max-lg:block hidden z-0 pointer-events-none sm:rounded-2xl"
                                style={{width: '100%', height: '100%'}}
                                alt="Сервисное обслуживание ворот Mobile Backdrop"
                            />

                            {/* Gradient overlay */}
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10 max-lg:block hidden z-10 pointer-events-none sm:rounded-2xl"/>

                            {/* Left Column */}
                            <div className="flex flex-col justify-center py-4 lg:py-0 relative z-20">
                                {/* Breadcrumbs */}
                                <nav
                                    className="flex flex-wrap items-center gap-1 text-xs sm:text-sm whitespace-nowrap overflow-x-auto scrollbar-none max-w-full text-gray-300 lg:text-gray-500 mb-6"
                                >
                                    <Link href="/" className="hover:text-[#E65F2B] transition-colors">
                                        Главная
                                    </Link>
                                    <span className="text-slate-400" aria-hidden="true">›</span>
                                    <span className="text-white lg:text-slate-900">Услуги</span>
                                </nav>

                                {/* Title */}
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white lg:text-slate-900 mb-6 leading-tight">
                                    Сервисное обслуживание и ремонт ворот, роллет и автоматики
                                </h1>

                                {/* Subtitle */}
                                <p className="text-lg text-gray-200 lg:text-gray-600 mb-8 leading-relaxed">
                                    Оперативный выезд бригады по Минску и всей Беларуси. Работаем с оборудованием
                                    ALUTECH, Nice, BFT, DoorHan и Comunello. Любая форма оплаты для физлиц и юрлиц.
                                </p>

                                {/* CTA Button */}
                                <Button
                                    size="lg"
                                    className="w-fit cta-button-primary"
                                    onClick={heroCta}
                                >
                                    Вызвать мастера / Заказать ремонт
                                    <ArrowRight className="ml-2 w-5 h-5"/>
                                </Button>

                                {/* Trust Badges */}
                                <div className="flex flex-wrap gap-6 mt-8">
                                    {heroBadges.map((badge) => (
                                        <div key={badge} className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                            <Check className="w-5 h-5 text-[#E65F2B] flex-shrink-0"/>
                                            <span>{badge}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Column - Hero Image */}
                            <div className="hidden lg:block w-full h-full relative z-20">
                                <img draggable={false}
                                    src={HERO_IMAGE}
                                    alt="Сервисное обслуживание ворот"
                                    className="w-full h-full object-cover rounded-2xl"
                                />
                            </div>

                        </div>
                    </div>
                </Container>
            </Section>

            {/* Core Service Directions */}
            <Section background="muted" className="py-8 lg:py-16">
                <Container background="muted">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-8 lg:mt-16 lg:mb-12">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            Направления работ
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Полный цикл сервиса: от диагностики до оригинальных запчастей и актов для страховой
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        {serviceDirections.map((service) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={service.title}
                                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col hover:shadow-md hover:border-[#E65F2B]/30 transition-all"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-[#F8F9FA] flex items-center justify-center mb-4 text-[#E65F2B]">
                                        <Icon className="w-6 h-6"/>
                                    </div>
                                    <h3 className="text-lg font-bold text-[#2F3E46] mb-2 leading-snug">{service.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-grow">{service.description}</p>
                                    <Button
                                        variant="outline"
                                        className="w-full justify-center"
                                        onClick={consultationCta(`[Страница Услуги — ${service.title}]`)}
                                    >
                                        {service.cta}
                                        <ArrowRight className="ml-2 w-4 h-4"/>
                                    </Button>
                                </div>
                            );
                        })}
                    </div>
                </Container>
            </Section>

            {/* Service Workflow — shared ProcessMap component */}
            <Section background="white" className="py-8 lg:py-20">
                <Container background="white">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-12 lg:mt-16 lg:mb-12">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            ЭТАПЫ ОТ ЗВОНКА ДО РЕЗУЛЬТАТА
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Прозрачный процесс: вы всегда знаете, что происходит с вашим оборудованием
                        </p>
                    </div>

                    <ProcessMap steps={processSteps}/>
                </Container>
            </Section>

            {/* Troubleshooting & Diagnostics */}
            <Section background="muted" className="py-8 lg:py-20">
                <Container background="muted">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-8 lg:mt-16 lg:mb-10">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            Частые поломки и решения
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Найдите свой симптом — подскажет, что именно нужно проверить или заменить
                        </p>
                    </div>

                    {/* Segmented tab control — same pattern as catalog pages */}
                    <div className="w-full max-w-[900px] mx-auto bg-zinc-100/80 p-1.5 rounded-2xl flex items-center justify-between relative select-none border border-zinc-200/30 mt-2 mb-6 lg:mb-8">
                        {troubleshootingTabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 text-center py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 relative z-10 whitespace-normal leading-tight ${
                                    activeTab === tab.id ? 'bg-white text-[#E65F2B] shadow-sm' : 'text-gray-500 hover:text-gray-900'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="hidden sm:grid grid-cols-[1fr_auto_1.4fr] gap-4 px-6 py-3.5 bg-[#F8F9FA] border-b border-gray-200 text-xs font-bold uppercase tracking-wide text-gray-500">
                                <span>Симптом</span>
                                <span/>
                                <span>Что делать</span>
                            </div>
                            {activeTroubleshooting.items.map((item, index) => (
                                <div
                                    key={item.symptom}
                                    className={`grid grid-cols-1 sm:grid-cols-[1fr_auto_1.4fr] gap-3 sm:gap-4 px-6 py-5 items-start ${
                                        index > 0 ? 'border-t border-gray-100' : ''
                                    }`}
                                >
                                    <div className="flex items-start gap-2.5">
                                        <SearchCheck className="w-4 h-4 text-[#E65F2B] mt-0.5 flex-shrink-0"/>
                                        <span className="text-sm font-semibold text-[#2F3E46] leading-snug">{item.symptom}</span>
                                    </div>
                                    <ArrowRight className="hidden sm:block w-4 h-4 text-gray-300 mt-1" aria-hidden="true"/>
                                    <p className="text-sm text-gray-600 leading-relaxed">{item.solution}</p>
                                </div>
                            ))}
                        </div>

                        {/* Safety callout */}
                        <div className="mt-6 bg-white rounded-2xl border border-[#E65F2B]/25 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                            <div className="flex items-start gap-3 flex-grow">
                                <ShieldCheck className="w-6 h-6 text-[#E65F2B] flex-shrink-0 mt-0.5"/>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Не рекомендуем проводить самостоятельный ремонт торсионных механизмов и электроники —
                                    это опасно и может лишить оборудование гарантии.
                                </p>
                            </div>
                            <Button className="cta-button-primary w-fit flex-shrink-0" onClick={heroCta}>
                                Получить консультацию мастера
                            </Button>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* Completed Works Showcase — unified portfolio component */}
            {hydrated && repairProjects.length > 0 && (
                <SplitPortfolio background="white" projects={repairProjects}/>
            )}

            {/* Bottom Conversion CTA — standard block */}
            <Section background="white" className="py-8 lg:py-20">
                <Container background="white">
                    <div className="max-w-3xl mx-auto text-center mt-6 mb-4 lg:mt-16 lg:mb-8">
                        <div className="flex justify-center gap-3 mb-6 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-600">
                                <BadgeCheck className="w-4 h-4 text-[#E65F2B]"/> Диагностика на объекте
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-600">
                                <ClipboardCheck className="w-4 h-4 text-[#E65F2B]"/> Акт выполненных работ
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-600">
                                <FileText className="w-4 h-4 text-[#E65F2B]"/> Документы для страховой
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-6">
                            Ворота вышли из строя? Мы починим
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Оставьте заявку — мастер перезвонит, уточнит симптомы и согласует время выезда по Минску и всей Беларуси
                        </p>
                        <Button
                            size="lg"
                            className="cta-button-primary"
                            onClick={heroCta}
                        >
                            Вызвать мастера / Заказать ремонт
                            <ArrowRight className="ml-2 w-5 h-5"/>
                        </Button>
                    </div>
                </Container>
            </Section>
        </>
    );
}
