'use client';

import {useState} from 'react';
import {ArrowRight, BellRing, Check, DoorOpen, KeyRound, Layers, Ruler, ShieldCheck} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Section} from '@/components/ui/section';
import {Container} from '@/components/ui/container';
import ProcessMap, {Step} from '@/components/features/process-map';
import ProductFeaturesSection, {FeatureCard} from '@/components/features/product-features-section';
import {ProductGrid, ProductDetailModal} from '@/components/features/product-grid';
import {useFeedbackModal} from '@/contexts/FeedbackModalContext';
import {useSiteData} from '@/contexts/SiteDataContext';
import {DataLoading} from '@/components/features/data-loading';
import {toProductCard, type ProductCard} from '@/data/types';

const WICKET_HERO_IMAGE = '/wickets/webp/furnitura-obzor.webp';

const processSteps: Step[] = [
    {
        icon: Ruler,
        time: '1-2 дня',
        title: 'Замеры',
        description: 'Выезд специалиста: размеры калитки, тип профиля трубы, текущая фурнитура и точки электропитания',
    },
    {
        icon: Layers,
        time: '5-10 дней',
        title: 'Подбор и изготовление',
        description: 'Комплект фурнитуры под ваш профиль 40×40 / 40×60 / 20×40 мм, при необходимости — новая калитка с лазерной резкой',
    },
    {
        icon: DoorOpen,
        time: '1 день',
        title: 'Установка',
        description: 'Монтаж замков, защёлок, ручек и домофонии бригадой Megador — обычно за один день',
    },
    {
        icon: Check,
        time: 'После работ',
        title: 'Оплата',
        description: 'Проверяете работу калитки и домофона — оплата после выполнения работ',
    },
];

const advantageCards: FeatureCard[] = [
    {
        id: 'european-brands',
        title: 'Европейские бренды',
        description: 'Замки и защёлки STUBLINA, CISA и ISEO — проверены в суровом климате и рассчитаны на годы эксплуатации.',
        icon: ShieldCheck,
        bullets: [
            {text: 'Порошковое покрытие против коррозии'},
            {text: 'Стойкость к морозу и перепадам температур'},
            {text: 'Готовность к интеграции с домофонией'},
        ],
    },
    {
        id: 'remote-access',
        title: 'Доступ не выходя из дома',
        description: 'Калитка открывается по сигналу аудио- или видеодомофона, кодовой панели или брелка.',
        icon: BellRing,
        bullets: [
            {text: 'Впустите гостя из машины или из дома'},
            {text: 'Кодовая панель для членов семьи и персонала'},
            {text: 'Видеодомофон — видите, кто у калитки'},
        ],
    },
    {
        id: 'fit-profile',
        title: 'Под ваш профиль',
        description: 'Вся фурнитура подобрана под стандартные трубы 40×40, 40×60 и 20×40 мм.',
        icon: KeyRound,
        bullets: [
            {text: 'Любой срез профиля — подберём аналог'},
            {text: 'Цвета фурнитуры под полотно и ворота'},
            {text: 'Ремонт и замена существующей фурнитуры'},
        ],
    },
];

const accessShowcase = [
    {
        image: '/wickets/webp/videodomofon-panel.webp',
        title: 'Видеодомофон и кодовая панель',
        text: 'Открывайте калитку с экрана домофона или вводите код на панели — без ключей и без выхода на улицу.',
    },
    {
        image: '/wickets/webp/zamki-domofoni.webp',
        title: 'Замки и защёлки под домофонию',
        text: 'Электромеханические CISA и STUBLINA срабатывают по сигналу домофона, брелка или кнопки внутри дома.',
    },
    {
        image: '/wickets/webp/lazernaya-rezka-kalitka.webp',
        title: 'Калитки с лазерной резкой',
        text: 'Декоративные вставки и узоры на калитке или воротах — точная резка без деформации металла.',
    },
];

export default function WicketsPage() {
    const {openModal} = useFeedbackModal();
    const {getProducts, hydrated} = useSiteData();
    const [selectedProduct, setSelectedProduct] = useState<ProductCard | null>(null);

    const wicketProducts = getProducts('wickets');
    const kits = wicketProducts.filter((p) => p.tab === 'kits').map(toProductCard);
    const locks = wicketProducts.filter((p) => p.tab === 'locks').map(toProductCard);
    const handles = wicketProducts.filter((p) => p.tab === 'handles').map(toProductCard);

    const openWicketModal = (title = 'Подобрать фурнитуру для калитки') =>
        openModal({
            scope: 'gate',
            gateInfo: {gateType: 'Калитка / фурнитура'},
            title,
            subtitle: 'Оставьте контакты — подберём комплект под профиль вашей калитки и пришлём цены',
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
                                src={WICKET_HERO_IMAGE}
                                className="absolute inset-0 object-cover opacity-60 max-lg:block hidden z-0 pointer-events-none sm:rounded-2xl"
                                style={{width: '100%', height: '100%'}}
                                alt="Фурнитура для калиток — мобильный фон"
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10 max-lg:block hidden z-10 pointer-events-none sm:rounded-2xl"/>

                            {/* Left Column */}
                            <div className="flex flex-col justify-center py-0 relative z-20">
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white lg:text-slate-900 mb-4 leading-tight">
                                    Калитки и фурнитура для ворот в Минске
                                </h1>

                                <p className="text-lg text-gray-200 lg:text-gray-600 mb-6 leading-relaxed">
                                    Замки, ручки и готовые комплекты европейского производства STUBLINA, CISA и ISEO.
                                    Дистанционное открытие с домофона — для профиля трубы 40×40, 40×60 и 20×40 мм.
                                </p>

                                <Button
                                    size="lg"
                                    className="w-fit cta-button-primary"
                                    onClick={() => openWicketModal()}
                                >
                                    Подобрать фурнитуру
                                    <ArrowRight className="ml-2 w-5 h-5"/>
                                </Button>

                                <div className="flex flex-wrap gap-6 mt-6">
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>STUBLINA, CISA, ISEO — европейское качество</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>Открытие с домофона, кодовой панели или брелка</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>Под профили 40×40, 40×60 и 20×40 мм</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Product Image */}
                            <div className="hidden lg:block w-full h-full relative z-20">
                                <img draggable={false}
                                    src={WICKET_HERO_IMAGE}
                                    alt="Замки, ручки и защёлки для калиток"
                                    className="w-full h-full object-cover rounded-2xl shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* Catalog — three product groups from backend */}
            <Section background="muted">
                <Container background="muted">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-10 lg:mt-12 lg:mb-12">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            Материалы для ворот и калиток
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Цены справочные — точную стоимость комплекта рассчитаем под вашу калитку
                        </p>
                    </div>

                    {[
                        {
                            title: 'Комплекты для калиток',
                            subtitle: 'Готовые наборы: от простой калитки до открывания с домофоном',
                            items: kits,
                        },
                        {
                            title: 'Замки и защёлки',
                            subtitle: 'Врезные замки, электрозащелки CISA и STUBLINA, упоры',
                            items: locks,
                        },
                        {
                            title: 'Ручки и цилиндры',
                            subtitle: 'Ручки, евроцилиндры и защитные накладки в цвет фурнитуры',
                            items: handles,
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
                            onClick={() => openWicketModal('Нужна консультация по фурнитуре')}
                        >
                            Не знаете, что подойдёт? Подберём по фото
                            <ArrowRight className="ml-2 w-5 h-5"/>
                        </Button>
                    </div>
                </Container>
            </Section>

            {/* Access control showcase */}
            <Section background="white">
                <Container background="white">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-10 lg:mt-12 lg:mb-12">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            Калитка, которая открывается сама
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Не нужно выходить из дома в дождь и мороз, чтобы впустить гостя —
                            достаточно одного сигнала с домофона
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {accessShowcase.map((item) => (
                            <div
                                key={item.title}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
                            >
                                <div className="aspect-[4/3] bg-[#F8F9FA]">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-[#2F3E46] mb-2">{item.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Advantages — bento-style feature cards */}
            <ProductFeaturesSection
                backgroundColor="gray"
                sectionTitle="Почему наша фурнитура"
                description="Европейские замки и защёлки, которые служат годами без ремонта"
                cards={advantageCards}
            />

            {/* Workflow */}
            <Section background="white" className="py-8 lg:py-20">
                <Container background="white">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-12 lg:mt-16 lg:mb-12">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{fontFamily: 'var(--font-montserrat)'}}
                        >
                            Этапы от заявки до готовой калитки
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Подберём фурнитуру под существующую калитку или изготовим новую под ключ
                        </p>
                    </div>
                    <ProcessMap steps={processSteps}/>
                </Container>
            </Section>

            {/* CTA */}
            <Section background="muted">
                <Container background="muted">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4">
                            Подберём фурнитуру за один день
                        </h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Пришлите фото калитки или размеры — менеджер рассчитает комплект и стоимость монтажа
                        </p>
                        <Button
                            size="lg"
                            className="cta-button-primary"
                            onClick={() => openWicketModal()}
                        >
                            Рассчитать стоимость
                            <ArrowRight className="ml-2 w-5 h-5"/>
                        </Button>
                    </div>
                </Container>
            </Section>

            <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)}/>
        </>
    );
}
