

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

export type Budget = {
   
    quantity : number
}

export type Expense = {
    id : string,
    name: string,
    amount : number,
    category : string,
    date : Value
}

export type DraftExpense = Omit<Expense, 'id'>

export type Category = {
    id : string,
    name : string,
    icon : string
}