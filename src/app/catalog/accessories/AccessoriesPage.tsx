'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight, Calendar, Check, ClipboardCheck, Wrench} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Section} from '@/components/ui/section';
import {Container} from '@/components/ui/container';
import {Step} from '@/components/features/process-map';
import {useFeedbackModal} from '@/contexts/FeedbackModalContext';
import {useSiteData} from '@/contexts/SiteDataContext';
import {DataLoading} from '@/components/features/data-loading';
import {ProductGrid, ProductDetailModal} from '@/components/features/product-grid';
import {toProductCard, type ProductCard as Product} from '@/data/types';

export default function AccessoriesPage() {
    const { openModal } = useFeedbackModal();
    const { getProducts, hydrated } = useSiteData();
    const [activeTab, setActiveTab] = useState<'remotes' | 'safety' | 'smart'>('remotes');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    // Tab 1: Пульты управления (4 products)
    const catalogProducts = getProducts('accessories');
    const remoteProducts: Product[] = catalogProducts.filter((p) => p.tab === 'remotes').map(toProductCard);

    // Tab 2: Элементы безопасности (5 products)
    const safetyProducts: Product[] = catalogProducts.filter((p) => p.tab === 'safety').map(toProductCard);

    // Tab 3: Умные модули (1 product)
    const smartProducts: Product[] = catalogProducts.filter((p) => p.tab === 'smart').map(toProductCard);

    const processSteps: Step[] = [
        {
            icon: ClipboardCheck,
            time: '1-2 дня',
            title: 'Замер',
            description: 'Консультация по выбору аксессуаров и проверка совместимости с вашей автоматикой',
        },
        {
            icon: Wrench,
            time: '1-3 дня',
            title: 'Доставка',
            description: 'Доставка выбранных аксессуаров или самовывоз из нашего офиса',
        },
        {
            icon: Calendar,
            time: '1 день',
            title: 'Настройка',
            description: 'Программирование пультов, установка датчиков и настройка GSM-модулей',
        },
    ];

    if (!hydrated) {
        return <DataLoading/>;
    }

    return (
        <>
            {/* Hero Section */}
            <Section className="bg-zinc-950 lg:bg-transparent !pt-0 lg:!pt-12 pb-12 sm:pb-16 p-0 lg:p-default relative">
                <Container size="xl"
                           className="bg-zinc-950 lg:bg-transparent !pt-0 lg:!pt-0 px-0 lg:px-default relative w-full max-w-full">
                    <div className="w-full max-w-[1200px] mx-auto relative lg:px-6">
                        <div
                            className="relative -mx-4 px-6 py-8 sm:-mx-6 sm:p-8 lg:mx-0 lg:p-0 rounded-none sm:rounded-2xl lg:bg-transparent grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-white lg:text-gray-900">

                            {/* Mobile backdrop image */}
                            <img draggable={false}
                                src="/accessories/webp/accessories_mobile_background.webp"
                                className="absolute inset-0 object-cover opacity-60 max-lg:block hidden z-0 pointer-events-none sm:rounded-2xl"
                                style={{width: '100%', height: '100%'}}
                                alt="Accessories Mobile Backdrop"
                            />

                            {/* Gradient overlay */}
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10 max-lg:block hidden z-10 pointer-events-none sm:rounded-2xl"/>

                            {/* Left Column */}
                            <div className="flex flex-col justify-center py-4 lg:py-0 relative z-20">
                                {/* Breadcrumbs */}
                                <nav
                                    className="flex flex-wrap items-center gap-1 text-xs sm:text-sm whitespace-nowrap overflow-x-auto scrollbar-none max-w-full text-gray-300 lg:text-gray-500 mb-6">
                                    <Link href="/" className="hover:text-[#E65F2B] transition-colors">
                                        Главная
                                    </Link>
                                    <span className="text-slate-400" aria-hidden="true">›</span>
                                    <span className="text-white lg:text-slate-900">Аксессуары</span>
                                </nav>

                                {/* Title */}
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white lg:text-slate-900 mb-6 leading-tight">
                                    Аксессуары для автоматики и шлагбаумов
                                </h1>

                                {/* Subtitle */}
                                <p className="text-lg text-gray-200 lg:text-gray-600 mb-8 leading-relaxed">
                                    Управляйте воротами не выходя из автомобиля и обеспечьте максимальную безопасность вашей семьи и автомобиля. Поможем подобрать пульты, датчики и GSM-модули под автоматику любого бренда с 100% гарантией совместимости.
                                </p>

                                {/* CTA Button */}
                                <Button 
                                    size="lg" 
                                    className="w-fit cta-button-primary" 
                                    onClick={() => openModal({
                                        scope: 'consultation',
                                        title: 'Подобрать аксессуары',
                                        subtitle: 'Поможем подобрать пульты, датчики и GSM-модули под вашу автоматику',
                                    })}
                                >
                                    Подобрать аксессуары
                                    <ArrowRight className="ml-2 w-5 h-5"/>
                                </Button>

                                {/* Trust Badges */}
                                <div className="flex flex-wrap gap-6 mt-8">
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>В наличии оригиналы NICE, Alutech, AN-Motors</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>Универсальные решения для любых приводов</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-200 lg:text-gray-600">
                                        <Check className="w-5 h-5 text-[#E65F2B]"/>
                                        <span>Помощь в программировании и настройке</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Product Image */}
                            <div className="hidden lg:block w-full flex items-center justify-center p-4 relative z-20">
                                <img draggable={false}
                                    src="/accessories/webp/accessories_mobile_background.webp"
                                    alt="Аксессуары для автоматики и шлагбаумов"
                                    className="w-full max-w-[480px] h-auto object-contain rounded-2xl"
                                />
                            </div>

                        </div>
                    </div>
                </Container>
            </Section>

            {/* Product Catalog with Tabs */}
            <Section background="muted" className="py-8 lg:py-16">
                <Container background="muted">
                    <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-4 lg:mt-16 lg:mb-8">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"
                            style={{ fontFamily: 'var(--font-montserrat)' }}
                        >
                            Каталог аксессуаров
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            Выберите категорию аксессуаров для вашей автоматики
                        </p>
                    </div>

                    {/* Tab Navigation */}
                    <div className="w-full max-w-[900px] mx-auto bg-zinc-100/80 p-1.5 rounded-2xl flex items-center justify-between relative select-none border border-zinc-200/30 mt-2 mb-4 lg:mt-6 lg:mb-8">
                        <button
                            onClick={() => setActiveTab('remotes')}
                            className={`flex-1 text-center py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 relative z-10 whitespace-normal leading-tight ${
                                activeTab === 'remotes' ? 'bg-white text-[#E65F2B] shadow-sm' : 'text-gray-500 hover:text-gray-900'
                            }`}
                        >
                            Пульты управления
                        </button>
                        <button
                            onClick={() => setActiveTab('safety')}
                            className={`flex-1 text-center py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 relative z-10 whitespace-normal leading-tight ${
                                activeTab === 'safety' ? 'bg-white text-[#E65F2B] shadow-sm' : 'text-gray-500 hover:text-gray-900'
                            }`}
                        >
                            Элементы безопасности
                        </button>
                        <button
                            onClick={() => setActiveTab('smart')}
                            className={`flex-1 text-center py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 relative z-10 whitespace-normal leading-tight ${
                                activeTab === 'smart' ? 'bg-white text-[#E65F2B] shadow-sm' : 'text-gray-500 hover:text-gray-900'
                            }`}
                        >
                            Умные модули
                        </button>
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'remotes' && (
                        <>
                            <h3 className="text-2xl font-bold text-[#2F3E46] mb-2 text-center">Пульты управления</h3>
                            <p className="text-gray-600 text-center mb-6">Универсальные пульты для автоматики различных брендов</p>
                            <ProductGrid products={remoteProducts} onProductClick={setSelectedProduct} />
                        </>
                    )}
                    {activeTab === 'safety' && (
                        <>
                            <h3 className="text-2xl font-bold text-[#2F3E46] mb-2 text-center">Элементы безопасности</h3>
                            <p className="text-gray-600 text-center mb-6">Фотоэлементы и сигнальные лампы для защиты людей и техники</p>
                            <ProductGrid products={safetyProducts} onProductClick={setSelectedProduct} />
                        </>
                    )}
                    {activeTab === 'smart' && (
                        <>
                            <h3 className="text-2xl font-bold text-[#2F3E46] mb-2 text-center">Умные модули</h3>
                            <p className="text-gray-600 text-center mb-6">GSM-модули для удаленного управления воротами</p>
                            <ProductGrid products={smartProducts} onProductClick={setSelectedProduct} />
                        </>
                    )}
                </Container>
            </Section>

            {/* Stages Block */}
            {/*<Section background="white" className="py-8 lg:py-20">*/}
            {/*    <Container background="white">*/}
            {/*        <div className="text-center max-w-3xl mx-auto px-4 mt-6 mb-12 lg:mt-16 lg:mb-12">*/}
            {/*            <h2*/}
            {/*                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-4"*/}
            {/*                style={{ fontFamily: 'var(--font-montserrat)' }}*/}
            {/*            >*/}
            {/*                ЭТАПЫ ОТ ЗВОНКА ДО РЕЗУЛЬТАТА*/}
            {/*            </h2>*/}
            {/*            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">*/}
            {/*                Простой и прозрачный процесс подбора и настройки аксессуаров*/}
            {/*            </p>*/}
            {/*        </div>*/}

            {/*        <ProcessMap steps={processSteps} />*/}
            {/*    </Container>*/}
            {/*</Section>*/}

            {/* CTA Section */}
            <Section background="white" className="py-8 lg:py-20">
                <Container background="white">
                    <div className="max-w-3xl mx-auto text-center mt-6 mb-4 lg:mt-16 lg:mb-8">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] mb-6">
                            Нужна помощь в выборе или программировании аксессуаров?
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Получите бесплатную консультацию от специалиста по подбору и настройке аксессуаров под вашу автоматику
                        </p>
                        <Button 
                            size="lg" 
                            className="cta-button-primary" 
                            onClick={() => openModal({
                                scope: 'consultation',
                                title: 'Консультация по аксессуарам',
                                subtitle: 'Получите бесплатную консультацию по подбору и настройке аксессуаров',
                            })}
                        >
                            Получить бесплатную консультацию
                            <ArrowRight className="ml-2 w-5 h-5"/>
                        </Button>
                    </div>
                </Container>
            </Section>

            {/* Product Detail Modal */}
            <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)}/>
        </>
    );
}
