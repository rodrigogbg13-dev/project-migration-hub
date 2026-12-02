import beleza1Video from "@/assets/videos/beleza-e-autocuidado-1.mp4.asset.json";
import beleza2Video from "@/assets/videos/beleza-e-autocuidado-2.mp4.asset.json";
import beleza3Video from "@/assets/videos/beleza-e-autocuidado-3.mp4.asset.json";
import esporte1Video from "@/assets/videos/esporte-1.mp4.asset.json";
import esporte2Video from "@/assets/videos/esporte-2.mp4.asset.json";
import esporte3Video from "@/assets/videos/esporte-3.mp4.asset.json";
import imobiliaria1Video from "@/assets/videos/imobiliaria-1.mp4.asset.json";
import imobiliaria2Video from "@/assets/videos/imobiliaria-2.mp4.asset.json";
import imobiliaria3Video from "@/assets/videos/imobiliaria-3.mp4.asset.json";
import diversos1Video from "@/assets/videos/diversos-1.mp4.asset.json";
import diversos2Video from "@/assets/videos/diversos-2.mp4.asset.json";
import diversos3Video from "@/assets/videos/diversos-3.mp4.asset.json";

import beleza1Thumb from "@/assets/videos/thumbs/beleza-e-autocuidado-1.jpg.asset.json";
import beleza2Thumb from "@/assets/videos/thumbs/beleza-e-autocuidado-2.jpg.asset.json";
import beleza3Thumb from "@/assets/videos/thumbs/beleza-e-autocuidado-3.jpg.asset.json";
import esporte1Thumb from "@/assets/videos/thumbs/esporte-1.jpg.asset.json";
import esporte2Thumb from "@/assets/videos/thumbs/esporte-2.jpg.asset.json";
import esporte3Thumb from "@/assets/videos/thumbs/esporte-3.jpg.asset.json";
import imobiliaria1Thumb from "@/assets/videos/thumbs/imobiliaria-1.jpg.asset.json";
import imobiliaria2Thumb from "@/assets/videos/thumbs/imobiliaria-2.jpg.asset.json";
import imobiliaria3Thumb from "@/assets/videos/thumbs/imobiliaria-3.jpg.asset.json";
import diversos1Thumb from "@/assets/videos/thumbs/diversos-1.jpg.asset.json";
import diversos2Thumb from "@/assets/videos/thumbs/diversos-2.jpg.asset.json";
import diversos3Thumb from "@/assets/videos/thumbs/diversos-3.jpg.asset.json";

export type ProjectCategory = "beleza" | "esporte" | "imobiliaria" | "diversos";

export interface Project {
  id: string;
  cat: ProjectCategory;
  catName: string;
  title: string;
  desc: string;
  file: string;
  poster: string;
  gradient: string;
  order: number;
}

export const PROJECTS: Project[] = [
  { id: "beleza-1", cat: "beleza", catName: "Beleza e Autocuidado", title: "Convite barbearia", desc: "Studio Barber Huggo - Maiobão.", file: beleza1Video.url, poster: beleza1Thumb.url, gradient: "linear-gradient(135deg, #5a1505, #c95b1f)", order: 1 },
  { id: "beleza-2", cat: "beleza", catName: "Beleza e Autocuidado", title: "Mês da mulher", desc: "Corpo Limpo - Turu.", file: beleza2Video.url, poster: beleza2Thumb.url, gradient: "linear-gradient(135deg, #c95b1f, #eacb85)", order: 2 },
  { id: "beleza-3", cat: "beleza", catName: "Beleza e Autocuidado", title: "Corte de cabelo", desc: "Bravix Barbearia - Chácara Brasil.", file: beleza3Video.url, poster: beleza3Thumb.url, gradient: "linear-gradient(135deg, #2a0d02, #c95b1f)", order: 3 },
  { id: "esporte-1", cat: "esporte", catName: "Esporte", title: "Aula experimental", desc: "Pressure Boxe - Paço do Lumiar.", file: esporte1Video.url, poster: esporte1Thumb.url, gradient: "linear-gradient(135deg, #5a1505, #d4a855)", order: 1 },
  { id: "esporte-2", cat: "esporte", catName: "Esporte", title: "Tênis de mesa", desc: "Independente Clube de Tênis de Mesa - São Luís.", file: esporte2Video.url, poster: esporte2Thumb.url, gradient: "linear-gradient(135deg, #070404, #5a1505)", order: 2 },
  { id: "esporte-3", cat: "esporte", catName: "Esporte", title: "Inauguração boxe", desc: "Pressure Boxe - Paço do Lumiar.", file: esporte3Video.url, poster: esporte3Thumb.url, gradient: "linear-gradient(135deg, #c95b1f, #3d1004)", order: 3 },
  { id: "imobiliaria-1", cat: "imobiliaria", catName: "Imobiliária", title: "Premiação imobiliária", desc: "Laura Oliveira - São Luís.", file: imobiliaria1Video.url, poster: imobiliaria1Thumb.url, gradient: "linear-gradient(135deg, #3d1004, #c8a05a)", order: 1 },
  { id: "imobiliaria-2", cat: "imobiliaria", catName: "Imobiliária", title: "Lançamento imobiliário", desc: "Laura Oliveira - São Luís.", file: imobiliaria2Video.url, poster: imobiliaria2Thumb.url, gradient: "linear-gradient(135deg, #070404, #c95b1f)", order: 2 },
  { id: "imobiliaria-3", cat: "imobiliaria", catName: "Imobiliária", title: "Lançamento imobiliário 2", desc: "Laura Oliveira - São Luís.", file: imobiliaria3Video.url, poster: imobiliaria3Thumb.url, gradient: "linear-gradient(135deg, #5a1505, #c95b1f)", order: 3 },
  { id: "diversos-1", cat: "diversos", catName: "Diversos", title: "Doações para comunidade carente", desc: "Grupo Murada - São Luís.", file: diversos1Video.url, poster: diversos1Thumb.url, gradient: "linear-gradient(135deg, #0f0605, #3d1004)", order: 1 },
  { id: "diversos-2", cat: "diversos", catName: "Diversos", title: "Agência de marketing", desc: "RiseUp - São Luís.", file: diversos2Video.url, poster: diversos2Thumb.url, gradient: "linear-gradient(135deg, #c95b1f, #5a1505)", order: 2 },
  { id: "diversos-3", cat: "diversos", catName: "Diversos", title: "Workshop barbeiros", desc: "Junior Sena - São Luís.", file: diversos3Video.url, poster: diversos3Thumb.url, gradient: "linear-gradient(135deg, #5a1505, #d4a855)", order: 3 },
];