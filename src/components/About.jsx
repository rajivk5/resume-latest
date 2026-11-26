
import React from 'react';
import { Box, Typography, Grid, Chip, Divider } from '@mui/material';
import { motion } from 'framer-motion';

import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiHtml5,
  SiCss3,
  SiGit,
  SiRedux,
  SiExpress,
  SiTailwindcss,
  SiGithub,
  SiPostman,
  SiJest,
  SiNpm,
} from 'react-icons/si';

const About = () => {
  const techStack = [
    { name: 'JavaScript (ES6+)', icon: <SiJavascript size={40} />, color: '#F7DF1E' },
    { name: 'React.js', icon: <SiReact size={40} />, color: '#61DAFB' },
    { name: 'Node.js', icon: <SiNodedotjs size={40} />, color: '#339933' },
    { name: 'Express.js', icon: <SiExpress size={40} />, color: '#FFFFFF' },
    { name: 'MongoDB', icon: <SiMongodb size={40} />, color: '#47A248' },
    { name: 'HTML5', icon: <SiHtml5 size={40} />, color: '#E34F26' },
    { name: 'CSS3', icon: <SiCss3 size={40} />, color: '#1572B6' },
    { name: 'Redux Toolkit', icon: <SiRedux size={40} />, color: '#764ABC' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss size={40} />, color: '#06B6D4' },
    { name: 'Git', icon: <SiGit size={40} />, color: '#F05032' },
    { name: 'GitHub', icon: <SiGithub size={40} />, color: '#FFFFFF' },
    { name: 'Postman', icon: <SiPostman size={40} />, color: '#FF6C37' },
    { name: 'Jest', icon: <SiJest size={40} />, color: '#C21325' },
    { name: 'npm', icon: <SiNpm size={40} />, color: '#CB3837' },
  ];

  const values = [
    'Clean & Maintainable Code',
    'Scalable Application Development',
    'Responsive UI Development',
    'RESTful API Development',
    'Problem Solving',
    'Continuous Learning',
    'Reusable Components',
    'Performance Optimization',
  ];

  const experience = [
    {
      title: 'Frontend Development',
      description:
        'Building responsive web applications and reusable React components using JavaScript, HTML5 and CSS3.',
    },
    {
      title: 'Backend Development',
      description:
        'Developing RESTful APIs, server-side logic, authentication and database operations using Node.js, Express.js and MongoDB.',
    },
    {
      title: 'Interactive Game Development',
      description:
        'Creating interactive educational games using JavaScript, DOM manipulation, animations and event handling.',
    },
    {
      title: 'Desktop Applications & Automation',
      description:
        'Developing internal desktop applications with Electron.js and Node.js automation scripts for large-scale file operations.',
    },
  ];

  return (
    <Box
      id="about"
      sx={{
        px: { xs: 3, md: 8 },
        py: 8,
        backgroundColor: '#000',
        color: '#fff',
      }}
    >
      {/* Header */}
      <Typography
        variant="h3"
        component={motion.h3}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        sx={{
          fontWeight: 700,
          mb: 4,
          color: '#99f2c8',
          '&:after': {
            content: '""',
            display: 'block',
            width: '60px',
            height: '4px',
            backgroundColor: '#99f2c8',
            mt: 1,
          },
        }}
      >
        About Me
      </Typography>

      {/* Introduction */}
      <Box sx={{ maxWidth: '900px', mb: 6 }}>
        <Typography
          variant="body1"
          paragraph
          sx={{ fontSize: '1.1rem', lineHeight: 1.9 }}
        >
          I'm a{' '}
          <Box component="span" sx={{ color: '#99f2c8', fontWeight: 600 }}>
            MERN Stack Developer with 4+ years of experience
          </Box>{' '}
          specializing in building responsive, interactive and scalable web
          applications using JavaScript (ES6+), React.js, Node.js,
          Express.js and MongoDB.
        </Typography>

        <Typography
          variant="body1"
          paragraph
          sx={{ fontSize: '1.1rem', lineHeight: 1.9 }}
        >
          My experience includes developing reusable React components,
          building RESTful APIs, implementing authentication, integrating
          third-party APIs and managing databases using MongoDB and Mongoose.
          I also have experience developing interactive educational games,
          desktop applications and automation tools.
        </Typography>

        <Typography
          variant="body1"
          paragraph
          sx={{ fontSize: '1.1rem', lineHeight: 1.9 }}
        >
          Currently working as an{' '}
          <Box component="span" sx={{ color: '#99f2c8', fontWeight: 600 }}>
            Associate Developer at Ratna Sagar Pvt. Ltd.
          </Box>{' '}
          I hold a Master of Computer Applications (MCA) and a Bachelor of
          Computer Applications (BCA) from Lingaya's Vidyapeeth.
        </Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(153, 242, 200, 0.2)', my: 6 }} />

      {/* Experience Areas */}
      <Box sx={{ mb: 8 }}>
        <Typography
          variant="h5"
          sx={{
            color: '#99f2c8',
            mb: 4,
            fontWeight: 600,
            '&:after': {
              content: '""',
              display: 'block',
              width: '60px',
              height: '3px',
              backgroundColor: '#99f2c8',
              mt: 1,
            },
          }}
        >
          What I Do
        </Typography>

        <Grid container spacing={3}>
          {experience.map((item, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
           
                sx={{
                  p: 3,
                  height: '100%',
                  borderRadius: 2,
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(153,242,200,0.15)',
                  transition: 'border-color 0.3s ease',
                  '&:hover': {
                    borderColor: '#99f2c8',
                  },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ color: '#99f2c8', mb: 1, fontWeight: 600 }}
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: '#ccc', lineHeight: 1.8 }}
                >
                  {item.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ borderColor: 'rgba(153, 242, 200, 0.2)', my: 6 }} />

      {/* Technologies */}
      <Box sx={{ mb: 8 }}>
        <Typography
          variant="h5"
          sx={{
            color: '#99f2c8',
            mb: 4,
            fontWeight: 600,
            '&:after': {
              content: '""',
              display: 'block',
              width: '60px',
              height: '3px',
              backgroundColor: '#99f2c8',
              mt: 1,
            },
          }}
        >
          Technologies I Work With
        </Typography>

        <Grid container spacing={3}>
          {techStack.map((tech, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 3,
                  minHeight: 135,
                  borderRadius: 2,
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(153,242,200,0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(153,242,200,0.05)',
                    borderColor: 'rgba(153,242,200,0.4)',
                  },
                }}
              >
                <Box sx={{ color: tech.color, mb: 2 }}>
                  {tech.icon}
                </Box>

                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 500,
                    color: '#fff',
                    textAlign: 'center',
                  }}
                >
                  {tech.name}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ borderColor: 'rgba(153, 242, 200, 0.2)', my: 6 }} />

      {/* Development Values */}
      <Box>
        <Typography
          variant="h5"
          sx={{
            color: '#99f2c8',
            mb: 4,
            fontWeight: 600,
            '&:after': {
              content: '""',
              display: 'block',
              width: '60px',
              height: '3px',
              backgroundColor: '#99f2c8',
              mt: 1,
            },
          }}
        >
          My Development Values
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {values.map((value, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Chip
                label={value}
                sx={{
                  px: 2,
                  py: 1.5,
                  backgroundColor: 'rgba(153,242,200,0.1)',
                  color: '#99f2c8',
                  border: '1px solid rgba(153,242,200,0.3)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  '&:hover': {
                    backgroundColor: 'rgba(153,242,200,0.2)',
                  },
                }}
              />
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default About;
