// Suunto Core-style dot digits: 6x14 grid, 2-dot-thick strokes ('1' is 4 wide
// with a 2-dot body), rendered at pitch 6 (5x5 dots) to keep the ~84 px height.
#pragma once
#include <stdint.h>

#define GLYPH_ROWS 14

typedef struct { uint8_t width; uint16_t rows[GLYPH_ROWS]; } DotGlyph;

// 6-wide bitmasks: 63=111111, 51=110011, 48=110000, 3=000011
static const DotGlyph GLYPH_0 = { 6, { 63, 63, 51, 51, 51, 51, 51, 51, 51, 51, 51, 51, 63, 63 } };
// 4-wide '1': 15=1111 (2-dot left head + 2-dot body), 3=0011 (2-dot body)
static const DotGlyph GLYPH_1 = { 4, { 15, 15, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3 } };
static const DotGlyph GLYPH_2 = { 6, { 63, 63, 3, 3, 3, 3, 63, 63, 48, 48, 48, 48, 63, 63 } };
static const DotGlyph GLYPH_3 = { 6, { 63, 63, 3, 3, 3, 3, 63, 63, 3, 3, 3, 3, 63, 63 } };
static const DotGlyph GLYPH_4 = { 6, { 51, 51, 51, 51, 51, 51, 63, 63, 3, 3, 3, 3, 3, 3 } };
static const DotGlyph GLYPH_5 = { 6, { 63, 63, 48, 48, 48, 48, 63, 63, 3, 3, 3, 3, 63, 63 } };
static const DotGlyph GLYPH_6 = { 6, { 63, 63, 48, 48, 48, 48, 63, 63, 51, 51, 51, 51, 63, 63 } };
static const DotGlyph GLYPH_7 = { 6, { 63, 63, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3 } };
static const DotGlyph GLYPH_8 = { 6, { 63, 63, 51, 51, 51, 51, 63, 63, 51, 51, 51, 51, 63, 63 } };
static const DotGlyph GLYPH_9 = { 6, { 63, 63, 51, 51, 51, 51, 63, 63, 3, 3, 3, 3, 63, 63 } };
static const DotGlyph GLYPH_COLON = { 2, { 0, 0, 0, 0, 3, 3, 0, 0, 3, 3, 0, 0, 0, 0 } };
static const DotGlyph GLYPH_DOT = { 2, { 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3 } };
static const DotGlyph GLYPH_MINUS = { 4, { 0, 0, 0, 0, 0, 0, 15, 15, 0, 0, 0, 0, 0, 0 } };

static const DotGlyph *dot_glyph_for(char c) {
  switch (c) {
    case '0': return &GLYPH_0;
    case '1': return &GLYPH_1;
    case '2': return &GLYPH_2;
    case '3': return &GLYPH_3;
    case '4': return &GLYPH_4;
    case '5': return &GLYPH_5;
    case '6': return &GLYPH_6;
    case '7': return &GLYPH_7;
    case '8': return &GLYPH_8;
    case '9': return &GLYPH_9;
    case ':': return &GLYPH_COLON;
    case '.': return &GLYPH_DOT;
    case '-': return &GLYPH_MINUS;
    default: return &GLYPH_DOT;
  }
}
