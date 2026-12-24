// Nomor telepon: hanya deretan digit yang tidak boleh terputus.
// Spasi dan tanda hubung tetap menjadi titik pindah baris yang aman.
export default function Phone({ value }) {
    return value.split(' ').map((token, tokenIndex) => (
        <span key={token}>
            {tokenIndex > 0 ? ' ' : ''}
            {token.split('-').map((group, groupIndex) => (
                <span key={groupIndex}>
                    {groupIndex > 0 ? '-' : ''}
                    <span className="whitespace-nowrap">{group}</span>
                </span>
            ))}
        </span>
    ));
}
