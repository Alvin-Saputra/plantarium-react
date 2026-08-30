import { Typography } from "@mui/material";

export default function LandingPage() {
    return (
        <div>
            <div className="flex justify-evenly items-center mr-16 ml-16">
                <div>
                    <Typography
                        variant="h1"
                        color="text.primary"

                        sx={{
                            fontWeight: 400,
                            fontSize: {
                                xs: "2.5rem",
                                sm: "3.5rem",
                                md: "4.5rem",
                            },
                            lineHeight: 1.1,
                            letterSpacing: "-0.03em",
                        }}

                    >
                        Start
                        <br />
                        Plant Care
                        <br />
                        at Heart
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{
                        mt: 4,               // Setara dengan mt-8 di Tailwind
                        lineHeight: 1.625,
                        maxWidth:450    // Setara dengan leading-relaxed di Tailwind
                    }}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit architecto
                        sed soluta consequuntur
                        placeat reprehenderit, expedita officia repellendus cum laudantium delectus velit debitis ipsum
                        culpa alias, id iure voluptates earum.
                    </Typography>
                </div>

                <img src="/images/Plant-img.png" alt="plant"></img>
            </div>
        </div>
    );
}