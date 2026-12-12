"use client";

import { useEffect, useState } from "react";
import { QUESTIONS, FLASHCARDS } from "./data";
import { supabase, isSupabaseConfigured } from "./supabase";

function normalizeQuestion(row) {
  return {
    id: row.id,
    topic: row.topic,
    difficulty: row.difficulty,
    question: row.question,
    options: Array.isArray(row.options) ? row.options : [],
    answer: Number(row.answer),
    explanation: row.explanation,
  };
}

function normalizeFlashcard(row) {
  return {
    id: row.id,
    topic: row.topic,
    front: row.front,
    back: row.back,
  };
}

export function useQuestionBank() {
  const [questions, setQuestions] = useState(QUESTIONS);
  const [flashcards, setFlashcards] = useState(FLASHCARDS);
  const [source, setSource] = useState(isSupabaseConfigured ? "loading" : "local");

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let cancelled = false;

    async function load() {
      try {
        const [questionsResult, flashcardsResult] = await Promise.all([
          supabase.from("questions").select("*").order("id"),
          supabase.from("flashcards").select("*").order("id"),
        ]);

        if (questionsResult.error) throw questionsResult.error;
        if (flashcardsResult.error) throw flashcardsResult.error;
        if (cancelled) return;

        const remoteQuestions = (questionsResult.data || []).map(normalizeQuestion);
        const remoteFlashcards = (flashcardsResult.data || []).map(normalizeFlashcard);

        if (remoteQuestions.length > 0) {
          setQuestions(remoteQuestions);
          setSource("remote");
        } else {
          setSource("local");
        }

        if (remoteFlashcards.length > 0) setFlashcards(remoteFlashcards);
      } catch (err) {
        if (!cancelled) setSource("local");
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return { questions, flashcards, source };
}
