import { formatCurrency } from '../helpers'

type AmountDisplayProps = {
    label: string,
    amount: number,
    className?: string
}

export default function AmountDisplay({ label, amount, className = '' }: AmountDisplayProps) {
    const formattedAmount = formatCurrency(amount)
    
    return (
        <div className={`${className} flex justify-between items-center`}>
            <p className="text-gray-700 font-medium">{label}</p>
            <p className="text-2xl font-bold text-gray-900">
                {formattedAmount}
            </p>
        </div>
    )
}
