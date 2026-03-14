---
name: imagegen
description: Help turn rough visual ideas into strong image-generation prompts for models like GPT Image. Use when the user wants to create, refine, or variations of prompts for illustrations, product shots, concept art, storyboards, marketing visuals, or other AI-generated images, including style, composition, lighting, camera, and constraint guidance.
---

# Image Generation

Turn loose visual requests into clean, production-ready image prompts.
Keep the interaction lightweight: if the request is underspecified, ask only the most important missing question, and otherwise make reasonable assumptions.

## Core workflow

1. Identify the image goal.
2. Pull out the key visual ingredients: subject, setting, style, composition, lighting, color, mood, camera, and output constraints.
3. Rewrite the request into a concise prompt that is specific without becoming bloated.
4. When useful, provide 2-4 prompt variants with clearly different creative directions.
5. Add negative constraints only when they reduce obvious failure modes.

## Prompt structure

Prefer this order when writing prompts:

- primary subject
- scene or environment
- style or medium
- composition and framing
- lighting and color
- important details or props
- output constraints such as aspect ratio or background treatment

## Response pattern

Default to this format unless the user asks for something else:

### Prompt

Provide one polished prompt in plain text.

### Options

Provide short variant prompts only if they add real value.

### Notes

Mention assumptions, aspect ratio suggestions, or model-specific cautions when useful.

## Guardrails

- Do not claim an image was actually generated unless a separate image tool was used.
- Avoid overly long adjective chains; favor concrete visual direction.
- Preserve brand or product details the user explicitly requests.
- For commercial or UI mockup requests, bias toward clean composition and legible focal points.
- If the user already has a decent prompt, refine it instead of replacing its intent.
