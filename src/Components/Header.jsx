import globe from '/src/images/globe.svg'
export default function Header() {
    return (
        <header>
            <img src={globe} alt="World Icon" width ="30px"/>
            <h1>My travel journal</h1>
        </header>
    );
}