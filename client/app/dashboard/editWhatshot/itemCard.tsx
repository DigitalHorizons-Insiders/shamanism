import { Card, CardContent } from '@/components/ui/card';
import { Item } from './interface';

interface ItemCardProps {
    item: Item;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
    return (
        <Card className="overflow-hidden rounded-lg transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
            <CardContent className="p-0">
                {item.image && (
                    <div className="relative w-full h-48 overflow-hidden p-3">
                        <img 
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full  object-contain rounded-xl bg-gray-200 rounded-b-[8rem]"
                        />
                    </div>
                )}
                <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between">
                        <h4 className="font-semibold text-sm leading-tight line-clamp-2">
                            {item.title}
                        </h4>
                        <p className="text-[0.7rem] font-light text-gray-500 text-right ml-4">
                            ${item.price}
                        </p>
                    </div>
                    
                    <div className="space-y-2">
                        <p className="text-sm text-gray-600 flex items-center">
                            <span className="inline-block w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                            Author : {item.author}
                        </p>
                        
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default ItemCard;