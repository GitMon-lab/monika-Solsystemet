type Props = {
    sok: string
    typ: string
    onSokChange: (nyText: string) => void
    onTypChange: (nyTyp: string) => void
}

export default function Filter({ sok, typ, onSokChange, onTypChange }: Props) {
    return (
        <form
            className="filter"
            role="search"
            onSubmit={(e) => e.preventDefault()}
        >
            <label>Sök planet</label>
            <input
                type="search"
                value={sok}
                onChange={(e) => onSokChange(e.target.value)}
            />
            <label>Typ</label>
            <select value={typ} onChange={(e) => onTypChange(e.target.value)}>
                <option value="alla">Alla</option>
                <option value="sten">Stenplaneter</option>
                <option value="gas">Gasjättar</option>
                <option value="is">Isjättar</option>
            </select>
        </form>
    )
}
