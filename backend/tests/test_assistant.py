import pytest
from app.services.ai_assistant import ai_assistant, AssistantResponse

@pytest.mark.asyncio
async def test_assistant_highest_risk_query():
    res = await ai_assistant.process_query("What is the current highest-risk village?")
    assert isinstance(res, AssistantResponse)
    assert isinstance(res.answer, str)
    assert len(res.answer) > 0
    # Ensure NO raw JSON curly braces or internal tool keys leak into answer string
    assert "{" not in res.answer
    assert "}" not in res.answer
    assert '"monitored_villages"' not in res.answer
    assert '"tool_used"' not in res.answer
    assert '"grounded_data"' not in res.answer
    assert len(res.sources) > 0

@pytest.mark.asyncio
async def test_assistant_bridge_closure_query():
    res = await ai_assistant.process_query("What happens if Bridge A closes?")
    assert isinstance(res, AssistantResponse)
    assert "{" not in res.answer
    assert "}" not in res.answer
    assert "Tilwara Mandakini Bridge" in res.answer
    assert res.data_status == "SIMULATED"

@pytest.mark.asyncio
async def test_assistant_intervention_query():
    res = await ai_assistant.process_query("Which intervention saves the most people?")
    assert isinstance(res, AssistantResponse)
    assert "{" not in res.answer
    assert "}" not in res.answer
    assert "Modeled Exposure Reduction" in res.answer
    assert len(res.sources) > 0

@pytest.mark.asyncio
async def test_assistant_shelter_query():
    res = await ai_assistant.process_query("Show emergency shelter capacity status")
    assert isinstance(res, AssistantResponse)
    assert "{" not in res.answer
    assert "}" not in res.answer
    assert "emergency shelters" in res.answer.lower()
    assert res.data_status in ("VALIDATED", "DEMO")
