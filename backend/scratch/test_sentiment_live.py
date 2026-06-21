import asyncio
import os
import sys
from pathlib import Path

# Add backend directory to sys.path to resolve local imports
sys.path.append(str(Path(__file__).resolve().parent.parent))

from app.schemas import ComposeRequest
from app.workflow import stream_composition_workflow
from app.config import get_settings

async def main():
    print("=== Testing Sentiment-Guided Workflow ===")
    settings = get_settings()
    
    # Define a set of sad/negative custom lyrics to evaluate the classifier
    sad_lyrics = (
        "In the shadows of the falling rain\n"
        "I can feel the weight of all my pain\n"
        "Cold wind blows and the lights fade out\n"
        "Lost in the dark, filled with fear and doubt."
    )
    
    request = ComposeRequest(
        style="Lo-fi",
        mood="Sad",
        theme="rainy night",
        key="C major",
        tempo_bpm=80,
        bars=8,
        custom_lyrics=sad_lyrics,
        creativity=0.7
    )
    
    print("Starting composition stream...")
    async for event in stream_composition_workflow(request):
        if event["type"] == "progress":
            print(f"[Progress] Node: {event['node']}, Agent: {event['agent']}, Quote: {event['quote']}")
        elif event["type"] == "complete":
            print("\n=== Workflow Completed Successfully ===")
            versions = event.get("compositions", {})
            balanced = versions.get("balanced")
            if balanced:
                print(f"Title: {balanced.get('title')}")
                print("Agent Trace:")
                for step in balanced.get("agent_trace", []):
                    print(f" - {step}")
                print("\nStyle Notes:")
                for note in balanced.get("style_notes", [])[:3]:
                    print(f" - {note}")
                print("\nOriginality Notes:")
                for note in balanced.get("originality_notes", [])[:3]:
                    print(f" - {note}")
                print("\nCommercial Safety Notes:")
                for note in balanced.get("commercial_notes", [])[:3]:
                    print(f" - {note}")
            else:
                print("Error: Balanced composition not found in output.")

if __name__ == "__main__":
    asyncio.run(main())
