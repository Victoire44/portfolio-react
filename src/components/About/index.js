import React from "react";
import { makeStyles, Typography, Box, Grid } from "@material-ui/core";
import portrait from "./assets/portrait.jpg";
import rothko from "./assets/rothko.jpg";
import firminGirard from "./assets/firmin-girard.jpg";
import sanfrancisco from "./assets/san-francisco.jpg";
import nantes from "./assets/nantes.jpg";
import Title from "../Title";
import { motion, useTransform, useViewportScroll } from "framer-motion"
import Section from "../Section";

const useStyles = makeStyles(theme => ({
    images: {
        position: "relative",
        height: 0,
        width: "100%",
        paddingBottom: "100%",
    },
    description: {
        fontFamily: "'Lato', sans-serif",
        fontSize: theme.spacing(4)
    }
}))

export default function About() {
    const classes = useStyles();

    const { scrollY } = useViewportScroll();

    return (
        <Section id="about" style={{ background: "#fafafa" }}>
            <Title>
                <Typography>Hello, I'm Victoire</Typography>
            </Title>
            <Grid container>
                <Grid item md={6} >
                    <Typography paragraph className={classes.description}>
                        <Box lineHeight={2}>
                            I'm a front-end developer based in Bordeaux, building web and mobile interfaces with React and React Native.
                            I care about the details people notice without thinking about them: a layout that breathes, an animation that feels natural, a page that loads fast.
                        </Box>
                        <br />
                        <Box lineHeight={2}>
                            I came to development from art history, a field I worked in for five years. That background still shapes how I work.
                            I look for balance between color, typography and space, and I like interfaces that feel calm, clear and quietly elegant.
                            After earning a Full-Stack Web Development certificate from UC Berkeley, I turned that sensitivity into products.
                        </Box>
                        <br />
                        <Box lineHeight={2}>
                            What I enjoy most is working where design and code meet. I work closely with designers to turn their mockups into interfaces
                            that stay faithful to the original intent, while staying fast, accessible and easy to maintain.
                        </Box>
                    </Typography>
                </Grid>
                <Grid item md={6}>
                    <div className={classes.images}>
                        <motion.img
                            src={portrait}
                            alt="Portrait"
                            style={{
                                width: "40%",
                                position: "absolute",
                                top: "30%",
                                left: "10%",
                                filter: "grayscale(60%)",
                                y: useTransform(scrollY, [1000, 4000], [100, -400])
                            }}
                        />
                        <motion.img
                            src={sanfrancisco}
                            alt="San Francisco"
                            style={{
                                height: "27%",
                                position: "absolute",
                                top: "77%",
                                left: "5%",
                                filter: "grayscale(60%)",
                                y: useTransform(scrollY, [1000, 4000], [100, -400])
                            }}
                        />
                        <motion.img
                            src={nantes}
                            alt="Nantes"
                            style={{
                                height: "14%",
                                position: "absolute",
                                top: "53%",
                                left: "52%",
                                filter: "grayscale(60%)",
                                y: useTransform(scrollY, [1000, 4000], [100, -100])
                            }}
                        />
                        <motion.img
                            src={firminGirard}
                            alt="Firmin Girard"
                            style={{
                                height: "28%",
                                position: "absolute",
                                top: "35%",
                                left: "55%",
                                filter: "grayscale(60%)",
                                y: useTransform(scrollY, [1000, 4000], [100, -300])
                            }}
                        />
                        <motion.img
                            src={rothko}
                            alt="Rothko"
                            style={{
                                height: "37%",
                                position: "absolute",
                                top: "77%",
                                left: "38%",
                                y: useTransform(scrollY, [1000, 4000], [100, -200])
                            }}
                        />
                    </div>
                </Grid>
            </Grid>
        </Section>
    )
}

