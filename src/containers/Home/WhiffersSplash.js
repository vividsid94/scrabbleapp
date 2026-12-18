import React, { useContext } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { ThemeContext } from '../../App';
import styles from './Home.module.css';

const FOX = '#C46F3E';

const FEATURES = [
  { label: 'Play', blurb: 'Real games. Real bots. Zero mercy.' },
  { label: 'Puzzle', blurb: 'Find the play. Solve the endgame.' },
  { label: 'No Whiff', blurb: 'Drill words. No board.' },
  { label: 'Arcade', blurb: 'Quick games. Full chaos.' },
];

export default function WhiffersSplash() {
  const { lightMode } = useContext(ThemeContext);
  const isDark = lightMode === 'dark';
  const text = isDark ? '#F9FAFB' : '#1F2937';
  const muted = isDark ? 'rgba(209, 213, 219, 0.9)' : '#6B7280';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        px: 3,
        py: 4,
        textAlign: 'center',
      }}
    >
      <Box className={styles.title} style={{ color: muted, fontSize: 18, marginBottom: 24 }}>
        Tile Turnover™ has moved
      </Box>

      <Box
        component="img"
        src="/images/whiffers-icon.png"
        alt="Whiffers fox logo"
        sx={{ width: { xs: 112, sm: 140 }, height: 'auto', mb: 2 }}
      />

      <Typography
        variant="h2"
        component="h1"
        sx={{ fontWeight: 800, color: text, letterSpacing: '-0.02em', fontSize: { xs: 44, sm: 60 }, mb: 1 }}
      >
        Whiffers
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: muted, maxWidth: 420, lineHeight: 1.6, fontSize: { xs: 17, sm: 19 }, mb: 3.5 }}
      >
        A brand-new site, and a big one. Launching January 15–18.
      </Typography>

      <Box
        sx={{
          display: 'inline-block',
          backgroundColor: FOX,
          color: '#fff',
          fontWeight: 700,
          fontSize: 18,
          px: 4,
          py: 1.5,
          borderRadius: 999,
          boxShadow: '0 6px 20px rgba(196, 111, 62, 0.35)',
          mb: 4,
        }}
      >
        Link coming soon
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: 1.5,
          maxWidth: 520,
          width: '100%',
        }}
      >
        {FEATURES.map((f) => (
          <Box
            key={f.label}
            sx={{
              textAlign: 'left',
              px: 2,
              py: 1.5,
              borderRadius: 2,
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(31,41,55,0.12)'}`,
              backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.6)',
            }}
          >
            <Typography sx={{ fontWeight: 700, color: FOX, fontSize: 15 }}>{f.label}</Typography>
            <Typography sx={{ color: muted, fontSize: 14 }}>{f.blurb}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
