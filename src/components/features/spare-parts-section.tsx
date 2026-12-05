'use client';

import {useState} from 'react';
import {Section} from '@/components/ui/section';
import {Container} from '@/components/ui/container';
import {ProductGrid, ProductDetailModal} from '@/components/features/product-grid';
import {toProductCard, type CatalogProduct, type ProductCard} from '@/data/types';

interface SparePartsSectionProps {
    /** Catalog products with tab = 'COMPONENTS' for this page's section. */
    products: CatalogProduct[];
    /** Section title shown above the grid. */
    sectionTitle: string;
    background?: 'white' | 'muted' | 'gray',
}

/**
 * Optional "Комплектующие и запчасти" catalog block for gate/barrier pages.
 * Reuses the shared ProductGrid (cart + fly-to-cart) and ProductDetailModal.
 * Renders nothing when no components exist for the section.
 */
export function SparePartsSection({ products, sectionTitle, background = 'white' }: SparePartsSectionProps) {
    const [selectedProduct, setSelectedProduct] = useState<ProductCard | null>(null);
    if (products.length === 0) return null;

    const cards = products.map(toProductCard);

    return (
        <>
            <Section background={background} className="py-8 lg:py-20">
                <Container background={background}>
                    <div className="text-center mb-10">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F3E46] font-montserrat mb-4">
                            Комплектующие и запчасти
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Оригинальные комплектующие и запчасти для {sectionTitle.toLowerCase()} — подберём и доставим под ваш заказ.
                        </p>
                    </div>
                    <ProductGrid products={cards} onProductClick={setSelectedProduct} centered/>
                </Container>
            </Section>
            <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)}/>
        </>
    );
}
