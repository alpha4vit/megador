'use client';

import {useCallback, useEffect, useState} from 'react';
import {ImageOff, X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useCart} from '@/contexts/CartContext';
import {useFeedbackModal} from '@/contexts/FeedbackModalContext';
import {FlyToCartLayer, useFlyToCart} from '@/components/features/fly-to-cart';
import type {ProductCard} from '@/data/types';

/** Neutral placeholder shown when a product image is missing or fails to load. */
function ImageFallback() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-300">
            <ImageOff className="w-10 h-10" strokeWidth={1.5}/>
            <span className="text-[11px] font-medium tracking-wide text-gray-400">Фото скоро появится</span>
        </div>
    );
}

/** Product image with graceful fallback for missing/empty URLs and load errors. */
function ProductImage({ src, alt, imgClassName = 'w-full h-full object-contain mix-blend-multiply' }: {
    src: string;
    alt: string;
    imgClassName?: string;
}) {
    const [failed, setFailed] = useState(false);
    if (!src || failed) return <ImageFallback/>;
    return (
        <img
            draggable={false}
            src={src}
            alt={alt}
            className={imgClassName}
            onError={() => setFailed(true)}
        />
    );
}

export function ProductGrid({ products, onProductClick, centered = false }: {
    products: ProductCard[];
    onProductClick: (product: ProductCard) => void;
    /** Centered flex layout: cards keep ~1/4 width on desktop and rows stay horizontally centered. */
    centered?: boolean;
}) {
    const { addToCart } = useCart();
    const { clones, spawnFlyClone, dismissFlyClone } = useFlyToCart();

    const handleAddToCart = (e: React.MouseEvent, product: ProductCard) => {
        e.stopPropagation();
        const card = (e.currentTarget as HTMLElement).closest('[data-product-card]');
        const imageEl = card?.querySelector('[data-product-image]');
        const fromRect = imageEl?.getBoundingClientRect();

        addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.subtitle,
        });

        if (fromRect) {
            spawnFlyClone(fromRect, product.image);
        } else {
            window.dispatchEvent(new CustomEvent('megador:cart-arrived'));
        }
    };
    // Calculate optimal desktop columns for balanced layout
    const getDesktopColumns = (count: number): number => {
        if (count % 3 === 0) return 3; // 6, 9 items -> 3 columns for balanced rows
        if (count === 4) return 4; // 4 items -> 4 columns for single row
        return 4; // Default to 4 columns
    };

    const desktopColumns = getDesktopColumns(products.length);
    const lgGridClass = desktopColumns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';

    // Flex widths mirror the grid breakpoints: 2 cols (gap-3) -> 3 cols (md, gap-6) -> 3/4 cols (lg, gap-6)
    const cardWidthClass = centered
        ? `w-[calc(50%-0.375rem)] md:w-[calc(33.333%-1rem)] ${desktopColumns === 3 ? 'lg:w-[calc(33.333%-1rem)]' : 'lg:w-[calc(25%-1.125rem)]'}`
        : '';

    return (
        <>
        <div className={centered ? 'flex flex-wrap justify-center gap-3 md:gap-6' : `grid grid-cols-2 gap-3 md:gap-6 md:grid-cols-3 ${lgGridClass}`}>
            {products.map((product) => (
                <div
                    key={product.id}
                    data-product-card
                    className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between cursor-pointer ${cardWidthClass}`}
                    onContextMenu={(event) => event.preventDefault()} onClick={() => onProductClick(product)}
                >
                    {/* Top Area: Product Image */}
                    <div data-product-image className="w-full aspect-square bg-[#F8F9FA] flex items-center justify-center p-2 rounded-t-lg overflow-hidden">
                        <ProductImage src={product.image} alt={product.title}/>
                    </div>

                    {/* Middle Area: Content & Badges */}
                    <div className="p-3 flex flex-col flex-grow">
                        <div className="flex flex-col gap-1.5 mb-2">
                            <span
                                className={`px-2 py-0.5 ${product.badgeStyle} text-white text-[10px] font-semibold rounded-full whitespace-nowrap w-fit`}
                            >
                                {product.badgeText}
                            </span>
                            <h4 className="text-sm font-bold text-[#2F3E46] leading-tight">
                                {product.title}
                            </h4>
                        </div>
                        <p className="text-xs text-gray-500 mb-3 line-clamp-1">{product.subtitle}</p>
                        {product.description && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onProductClick(product);
                                }}
                                className="text-xs text-[#E65F2B] font-semibold hover:underline mb-3"
                            >
                                Подробнее
                            </button>
                        )}
                        
                        {/* Key Specifications */}
                        <div className="space-y-1 flex-grow">
                            {product.specs.slice(0, 3).map((spec, idx) => (
                                <div key={idx} className="text-xs text-gray-600 flex items-center gap-1">
                                    <div className="w-1 h-1 bg-gray-300 rounded-full flex-shrink-0"/>
                                    <span className="truncate">{spec}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom Area: Price & Action */}
                    <div className="p-3 pt-0 border-t border-gray-100 mt-auto">
                        <div className="mb-2">
                            <div className="text-base font-bold text-[#E65F2B]">{product.price}</div>
                        </div>
                        <Button
                            size="sm"
                            className="w-full text-xs bg-[#E65F2B] hover:bg-[#d5541e] text-white font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                            onClick={(e) => handleAddToCart(e, product)}
                        >
                            В корзину
                        </Button>
                    </div>
                </div>
            ))}
            {products.length === 0 && (
                <p className={`${centered ? 'basis-full ' : ''}text-center text-gray-500 py-10`}>В этой категории пока нет товаров</p>
            )}
        </div>

        <FlyToCartLayer clones={clones} onDismiss={dismissFlyClone} />
        </>
    );
}

/**
 * Product detail modal (desktop dialog + mobile bottom sheet) with
 * enter/exit animations. Pass `product` to open; call `onClose` to dismiss.
 */
export function ProductDetailModal({ product, onClose }: { product: ProductCard | null; onClose: () => void }) {
    const { openModal } = useFeedbackModal();
    const [displayed, setDisplayed] = useState<ProductCard | null>(product);
    const [isMounted, setIsMounted] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [prevProduct, setPrevProduct] = useState(product);

    // Adjust state during render when `product` changes (React docs pattern).
    if (product !== prevProduct) {
        setPrevProduct(product);
        if (product) {
            setDisplayed(product);
            setIsClosing(false);
            setIsMounted(false);
        } else {
            setDisplayed(null);
            setIsMounted(false);
            setIsClosing(false);
        }
    }

    // Enter animation after the product is displayed
    useEffect(() => {
        if (!product) return;
        const t = setTimeout(() => setIsMounted(true), 10);
        return () => clearTimeout(t);
    }, [product]);

    const requestClose = useCallback(() => {
        if (isClosing) return;
        setIsClosing(true);
        setIsMounted(false);
        setTimeout(onClose, 300);
    }, [isClosing, onClose]);

    // Escape key closes the modal
    useEffect(() => {
        if (!displayed) return;
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') requestClose();
        };
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [displayed, requestClose]);

    if (!displayed) return null;

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
            onClick={requestClose}
        >
            {/* Desktop Modal */}
            <div
                className={`hidden md:flex rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden transition-all duration-300 ease-out ${isClosing || !isMounted ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="w-1/2 bg-white rounded-l-2xl flex items-center justify-center p-8 relative">
                    <ProductImage
                        src={displayed.image}
                        alt={displayed.title}
                        imgClassName="w-full h-full object-contain max-h-[500px]"
                    />
                </div>
                <div className="w-1/2 bg-slate-50 rounded-r-2xl p-8 flex flex-col overflow-y-auto">
                    <button
                        onClick={requestClose}
                        className="self-end mb-4 p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                    {displayed.badgeText && (
                        <span
                            className={`px-3 py-1 ${displayed.badgeStyle} text-white text-sm font-semibold rounded-full w-fit mb-4`}
                        >
                            {displayed.badgeText}
                        </span>
                    )}
                    <h2 className="text-2xl font-bold text-[#2F3E46] mb-2">{displayed.title}</h2>
                    <p className="text-gray-500 mb-4">{displayed.subtitle}</p>

                    {displayed.description && (
                        <div className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
                            {displayed.description}
                        </div>
                    )}

                    <div className="space-y-2 mb-6">
                        {displayed.specs.map((spec, idx) => (
                            <div key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full flex-shrink-0"/>
                                <span>{spec}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto">
                        <div className="mb-4">
                            <div className="text-2xl font-bold text-[#E65F2B]">{displayed.price}</div>
                        </div>
                        <Button
                            size="lg"
                            className="w-full cta-button-primary"
                            onClick={() => openModal({
                                scope: 'product',
                                productInfo: {
                                    name: displayed.title,
                                    brand: displayed.subtitle,
                                    price: displayed.price,
                                    specs: displayed.specs,
                                },
                            })}
                        >
                            ЗАКАЗАТЬ
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Sheet */}
            <div
                className={`md:hidden fixed bottom-0 inset-x-0 bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto p-5 z-50 transition-transform duration-300 ease-in-out ${isClosing || !isMounted ? 'translate-y-full' : 'translate-y-0'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Drag Handle */}
                <div className="flex justify-center mb-4">
                    <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
                </div>

                {/* Product Image */}
                <div className="w-full aspect-square bg-[#F8F9FA] flex items-center justify-center p-4 rounded-xl mb-4 relative">
                    <ProductImage src={displayed.image} alt={displayed.title}/>
                </div>

                {/* Product Info */}
                {displayed.badgeText && (
                    <span
                        className={`px-3 py-1 ${displayed.badgeStyle} text-white text-xs font-semibold rounded-full w-fit mb-3`}
                    >
                        {displayed.badgeText}
                    </span>
                )}
                <h2 className="text-xl font-bold text-[#2F3E46] mb-1">{displayed.title}</h2>
                <p className="text-sm text-gray-500 mb-4">{displayed.subtitle}</p>

                {displayed.description && (
                    <div className="text-slate-600 text-sm leading-relaxed mb-4">
                        {displayed.description}
                    </div>
                )}

                <div className="space-y-2 mb-4">
                    {displayed.specs.map((spec, idx) => (
                        <div key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-gray-300 rounded-full flex-shrink-0"/>
                            <span>{spec}</span>
                        </div>
                    ))}
                </div>

                {/* Price and CTA */}
                <div className="mb-4 pt-4 border-t border-gray-100">
                    <div className="text-xl font-bold text-[#E65F2B]">{displayed.price}</div>
                </div>
                <Button
                    size="lg"
                    className="w-full cta-button-primary"
                    onClick={() => openModal({
                        scope: 'product',
                        productInfo: {
                            name: displayed.title,
                            brand: displayed.subtitle,
                            price: displayed.price,
                            specs: displayed.specs,
                        },
                    })}
                >
                    ЗАКАЗАТЬ
                </Button>
            </div>
        </div>
    );
}
