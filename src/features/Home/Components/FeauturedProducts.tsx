import ProductCard from "@/features/Products/Components/ProductCard"
import { getProducts } from "@/features/Products/Server/Products.action"
import StaggerReveal from "./Animation/products"

export default async function FeauturedProducts() {
    const response = await getProducts()
    return (
        <>
        <section className="py-10 scroll-fade-up">
            <div className="container mx-auto">
                <div className="flex items-center gap-3 my-8">
                  
                    <h2 className="text-3xl font-bold text-gray-800">
                        Featured Products
                    </h2>
                </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {
                response.data.map((Product, index) => (
                <StaggerReveal key={Product._id}>
                    <ProductCard info={Product} />
                </StaggerReveal>
                ))
            }
            </div>
            </div>
        </section>
        
        </>
    )
}
