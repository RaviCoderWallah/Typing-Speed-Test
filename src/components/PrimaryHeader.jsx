import mobileLogo from "../assets/logo-small.svg"
import desktopLogo from "../assets/logo-large.svg"
import personalBest from "../assets/icon-personal-best.svg"

const PrimaryHeader = () => {
    return (
        <header className="max-w-6xl mx-auto py-8">
            <section className="flex justify-between items-center">
                <picture>
                    <source media="(max-width: 600px)" srcset={mobileLogo} />
                    <source media="(min-width: 601px)" srcset={desktopLogo} />
                    <img src={desktopLogo} alt="Typing Test Logo" />
                </picture>
                <div className="flex gap-2 items-center">
                    <img src={personalBest} alt="Personal Best Score" />
                    <p className="text-neutral-400">
                        Personal Best: <span className="text-white">{92} WPM</span>
                    </p>
                </div>
            </section>
        </header>
    )
}

export default PrimaryHeader