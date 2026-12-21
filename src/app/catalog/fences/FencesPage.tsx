'use client';

import Link from 'next/link';
import {useState} from 'react';
import {ArrowRight, Check, Layers, Ruler, ShieldCheck, Wind} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Section} from '@/components/ui/section';
import {Container} from '@/components/ui/container';
import ProcessMap, {Step} from '@/components/features/process-map';
import {SplitPortfolio, Project} from '@/components/features/split-portfolio';
import ProductFeaturesSection, {FeatureCard} from '@/components/features/product-features-section';
import {ProductGrid, ProductDetailModal} from '@/components/features/product-grid';
import {useFeedbackModal} from '@/contexts/FeedbackModalContext';
import {useSiteData} from '@/contexts/SiteDataContext';
import {DataLoading} from '@/components/features/data-loading';
import {formatPrice, projectTitle, toProductCard, type ProductCard} from '@/data/types';

const FENCE_HERO_IMAGE = '/fences/webp/zabor-dlya-doma-zhalyuzi.webp';

const processSteps: Step[] = [
    {
        icon: Ruler,
        time: '1-2 дня',
        title: 'Замеры',
        description: 'Выезд специалиста на участок: точные размеры, грунт, выбор профиля и покрытия забора',
    },
    {
        icon: Layers,
        time: '5-10 дней',
        title: 'Изготовление',
        description: 'Раскрой металла, прокат ламелей, сварка каркаса и нанесение полимерного покрытия',
    },
    {
        icon: ShieldCheck,
        time: '1 день',
        title: 'Установка',
        description: 'Монтаж забора, столбов и калитки бригадой Megador — обычно за один день',
    },
    {
        icon: Check,
        time: 'После работ',
        title: 'Оплата',
        description: 'Принимаете готовый забор, проверяете качество — оплата после выполнения работ',
    },
];

const advantageCards: FeatureCard[] = [
    {
        id: 'durability',
        title: 'Срок службы без ухода',
        description: 'Оцинкованная сталь 0,4–0,8 мм с полимерным покрытием не корродирует и не требует покраски.',
        icon: ShieldCheck,
        bullets: [
            {text: 'Цинк + полиэстер или порошковая окраска'},
            {text: 'Стойкость к дождю, снегу и УФ'},
            {text: 'Не гниёт и не выгорает, в отличие от дерева'},
        ],
    },
    {
        id: 'louver-benefits',
        title: 'Жалюзи: воздух, свет, тишина',
        description: 'Ламели под углом закрывают обзор с улицы, но пропускают воздух и солнечный свет.',
        icon: Wind,
        bullets: [
            {text: 'Растения на участке получают свет и вентиляцию'},
            {text: 'Угол ламелей гасит уличный шум'},
            {text: 'Малая парусность — забор не страдает от ветра'},
        ],
    },
    {
        id: 'turnkey',
        title: 'Проект под ключ',
        description: 'Подберём конструктив, посчитаем смету и смонтируем забор на вашем участке.',
        icon: Ruler,
        bullets: [
            {text: 'Любая конфигурация: штакетник, жалюзи, ковка'},
            {text: 'Любой цвет и оттенок из палитры производителей'},
            {text: 'Ворота и калитка в едином стиле с забором'},
        ],
    },
];

export default function FencesPage() {
    const {openModal} = useFeedbackModal();
    const {getProducts, getProjects, hydrated} = useSiteData();
    const [selectedProduct, setSelectedProduct] = useState<ProductCard | null>(null);

    const fenceProducts = getProducts('fences');
    const shtaketnik = fenceProducts.filter((p) => p.tab === 'shtaketnik').map(toProductCard);
    const zhalyuzi = fenceProducts.filter((p) => p.tab === 'zhalyuzi').map(toProductCard);
    const exclusive = fenceProducts.filter((p) => p.tab === 'exclusive').map(toProductCard);

    const fenceProjects: Project[] = getProjects('fences', true).map((item, index) => ({
        id: index + 1,
        title: projectTitle(item),
        location: item.location,
        material: item.series?.trim() ? `Серия ${item.series.trim()}` : (item.typeLabel || 'Металл'),
        automation: item.automation?.trim() || 'Стандартная',
        installationTime: item.timeline?.trim() || '—',
        priceRange: formatPrice(item),
        description: item.description || `Проект: ${projectTitle(item)}. Изготовление и монтаж забора под ключ.`,
        image: item.images[0],
    }));

    const openFenceModal = (title = 'Хочу забор под ключ') =>
        openModal({
            scope: 'gate',
            gateInfo: {gateType: 'Забор'},
            title,
            subtitle: 'Оставьте контакты — рассчитаем стоимость забора по размерам вашего участка',
        });

    if (!hydrated) {
        return <DataLoading/>;
    }

    return (
        <>
            {/* Hero */}
            <Section className="bg-zinc-950 lg:bg-transparent !pt-0 lg:!pt-12 pb-12 sm:pb-16 p-0 lg:p-default relative">
                <Container size="xl"
                           className="bg-zinc-950 lg:bg-transparent !pt-0 lg:!pt-0 px-0 lg:px-default relative w-full max-w-full">
                    <div className="w-full max-w-[1200px] mx-auto relative lg:px-6">
                        <div
                            className="relative -mx-4 px-6 py-8 sm:-mx-6 sm:p-8 lg:mx-0 lg:p-0 rounded-none sm:rounded-2xl lg:bg-transparent grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch text-white lg:text-gray-900">

                            {/* Mobile backdrop */}
                            <img draggable={false}
                                src={FENCE_HERO_IMAGE}
                                className="absolute inset-0 object-cover opacity-60 max-lg:block hidden z-0 pointer-events-none sm:rounded-2xl"
                                style={{width: '100%', height: '100%'}}
                                alt="Забор — мобильный фон"
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10 max-lg:block hidden z-10 pointer-events-none sm:rounded-2xl"/>

                            {/* Left Column */}
                            <div className="flex flex-col justify-center py-0 relative z-20">
                                <nav
                                    className="flex flex-wrap items-center gap-1 text-xs sm:text-sm whitespace-nowrap overflow-x-auto scrollbar-none max-w-full text-gray-300 lg:text-gray-500 mb-4">
                                    <Link href="/" className="hover:text-[#E65F2B] transition-colors">Главная</Link>
                                    <span className="text-slate-400" aria-hidden="true">›</span>
                                    <span className="text-white lg:text-slate-900">Заборы</span>
                                </nav>

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white lg:text-slate-900 mb-4 leading-tight">
                                    Заборы из металла под ключ в Минске
                                </h1>

                                <p className="text-lg text-gray-200 lg:text-gray-600 mb-6 leading-relaxed">
                                    Штакетник, заборы-жалюзи и кованые ограждения: оцинкованная сталь 0,4–0,8 мм
                                    с полимерным покрытием. Замер, изготовление и монтаж — под ключ.
                                </p>

                                <Button
                                    size="lg"
                                    className="w-fit cta-button-primary"
                                    onClick={() => openFenceModal()}
                                >
                                    Рассчитать стоимость забора
                                    <ArrowRight className="ml-2 w-5 h-5"/>
                                </Button>

                                <div className="flex flex-wrap gap-6 mt-6">
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>Любой профиль: штакетник, жалюзи, ковка, ранчо</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>Цены за погонный метр и м² — без скрытых платежей</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>Гарантия на материалы и монтажные работы</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Product Image */}
                            <div className="hidden lg:block w-full h-full relative z-20">
                                <img draggable={false}
                                    src={FENCE_HERO_IMAGE}
                                    alt="Забор-жалюзи под ключ"
                                    className="w-full h-full object-cover rounded-2xl shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* Materials & profiles — three product groups from backend */}
            <Section background="muted">
                <Container background="muted">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-10 lg:mt-12 lg:mb-12">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            Материалы для забора
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Выберите профиль — остальное сделают наши специалисты: от замера до монтажа
                        </p>
                    </div>

                    {[
                        {
                            title: 'Металлоштакетник',
                            subtitle: 'Долговечная альтернатива деревянному штакетнику — от 3,3 BYN/м.п.',
                            items: shtaketnik,
                        },
                        {
                            title: 'Заборы-жалюзи',
                            subtitle: 'Ламели под углом: закрытый обзор, воздух и свет — от 35 BYN/м²',
                            items: zhalyuzi,
                        },
                        {
                            title: 'Эксклюзивные решения',
                            subtitle: 'Ранчо, лазерная резка, ковка со столбами из клинкера, ворота с калиткой',
                            items: exclusive,
                        },
                    ].map((group) => group.items.length > 0 && (
                        <div key={group.title} className="mb-12 last:mb-0">
                            <div className="text-center mb-6">
                                <h3 className="text-2xl sm:text-3xl font-bold text-[#2F3E46]">{group.title}</h3>
                                <p className="text-sm sm:text-base text-gray-500 mt-1">{group.subtitle}</p>
                            </div>
                            <ProductGrid products={group.items} onProductClick={setSelectedProduct} centered/>
                        </div>
                    ))}

                    <div className="mt-10 text-center">
                        <Button
                            size="lg"
                            className="cta-button-primary"
                            onClick={() => openFenceModal('Не нашёл нужный профиль — нужна консультация')}
                        >
                            Подобрать забор по фото или эскизу
                            <ArrowRight className="ml-2 w-5 h-5"/>
                        </Button>
                    </div>
                </Container>
            </Section>

            {/* Advantages — bento-style feature cards */}
            <ProductFeaturesSection
                backgroundColor="white"
                sectionTitle="Почему забор из металла"
                description="Что даёт оцинкованная сталь с полимерным покрытием по сравнению с деревом и профнастилом"
                cards={advantageCards}
            />

            {/* Workflow */}
            <Section background="muted" className="py-8 lg:py-20">
                <Container background="muted">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-12 lg:mt-16 lg:mb-12">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            Этапы от звонка до готового забора
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Прозрачный процесс: вы всегда знаете, что происходит с вашим ограждением
                        </p>
                    </div>
                    <ProcessMap steps={processSteps}/>
                </Container>
            </Section>

            {/* Portfolio */}
            {fenceProjects.length > 0 && <SplitPortfolio background="white" projects={fenceProjects}/>}

            {/* CTA */}
            <Section background="muted">
                <Container background="muted">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4">
                            Рассчитаем ваш забор за один день
                        </h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Оставьте заявку — менеджер уточнит размеры, подберёт профиль и пришлёт смету
                        </p>
                        <Button
                            size="lg"
                            className="cta-button-primary"
                            onClick={() => openFenceModal()}
                        >
                            Заказать расчёт забора
                            <ArrowRight className="ml-2 w-5 h-5"/>
                        </Button>
                    </div>
                </Container>
            </Section>

            <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)}/>
        </>
    );
}
