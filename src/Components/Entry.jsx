import marker from '/src/images/marker.svg'
export default function Entry(props) {
    return(
        <article className="journal-entry">
            <div className="main-image-container">
                <img
                    className="main-image"
                    src={props.img.src}
                    alt={props.img.alt}
                />
            </div>
            <div className="journal-content">
                <div className="journal-location-row">
                    <img className="Marker" src={marker} alt="Marker Icon" />
                    <span className="journal-location">{props.country}</span>
                    <a className="journal-link" href={props.googleMapsLink} target="_blank" rel="noopener noreferrer">
                        View on Google Maps
                    </a>
                </div>
                <h2 className="journal-title">{props.title}</h2>
                <p className="journal-date">{props.dates}</p>
                <p className="journal-description">
                    {props.text}
                </p>
            </div>
        </article>
    )
}