// Attractiveness Evaluation System
// Based on facial aesthetics research, golden ratio principles, and symmetry studies

export interface EvaluationCategory {
  id: string;
  name: string;
  description: string;
  weight: number; // percentage weight in overall score
  subcriteria: SubCriterion[];
}

export interface SubCriterion {
  id: string;
  name: string;
  description: string;
  idealRange?: string;
  commonIssues: string[];
}

export interface AnalysisResult {
  overallScore: number; // 0-100
  categoryScores: CategoryScore[];
  strengths: string[];
  recommendations: Recommendation[];
  symmetryScore: number;
}

export interface CategoryScore {
  categoryId: string;
  score: number;
  feedback: string;
}

export interface Recommendation {
  category: string;
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  expectedImpact: string;
  timeframe: string;
  cost: 'free' | 'low' | 'medium' | 'high';
}

export const EVALUATION_CATEGORIES: EvaluationCategory[] = [
  {
    id: 'facial_symmetry',
    name: 'Facial Symmetry',
    description: 'Bilateral symmetry is a key indicator of genetic health and attractiveness',
    weight: 20,
    subcriteria: [
      {
        id: 'vertical_symmetry',
        name: 'Vertical Symmetry',
        description: 'Left-right facial balance',
        idealRange: '95-100% symmetry',
        commonIssues: ['Uneven eye height', 'Asymmetric jaw', 'Nose deviation']
      },
      {
        id: 'horizontal_proportions',
        name: 'Horizontal Proportions',
        description: 'Balance across facial thirds',
        idealRange: 'Equal thirds distribution',
        commonIssues: ['Elongated mid-face', 'Short lower third', 'Prominent forehead']
      }
    ]
  },
  {
    id: 'facial_proportions',
    name: 'Facial Proportions',
    description: 'Golden ratio and ideal proportions between facial features',
    weight: 18,
    subcriteria: [
      {
        id: 'facial_thirds',
        name: 'Facial Thirds',
        description: 'Hairline to brows, brows to nose base, nose base to chin',
        idealRange: '1:1:1 ratio',
        commonIssues: ['Long mid-face', 'Short chin', 'High hairline']
      },
      {
        id: 'facial_fifths',
        name: 'Facial Fifths',
        description: 'Face width divided into five equal parts',
        idealRange: 'Eye width = inter-eye distance',
        commonIssues: ['Wide-set eyes', 'Close-set eyes', 'Narrow face']
      },
      {
        id: 'golden_ratio',
        name: 'Golden Ratio (φ = 1.618)',
        description: 'Mathematical beauty proportions',
        idealRange: 'Multiple facial measurements approaching φ',
        commonIssues: ['Non-ideal ratios between features']
      }
    ]
  },
  {
    id: 'eye_area',
    name: 'Eye Area',
    description: 'Eyes are the most important facial feature for attractiveness',
    weight: 16,
    subcriteria: [
      {
        id: 'eye_shape',
        name: 'Eye Shape & Position',
        description: 'Almond shape, positive canthal tilt, adequate exposure',
        idealRange: '2-5° positive canthal tilt',
        commonIssues: ['Negative canthal tilt', 'Excessive scleral show', 'Deep-set eyes', 'Bulging eyes']
      },
      {
        id: 'eyebrows',
        name: 'Eyebrow Shape & Position',
        description: 'Frame and enhance the eyes',
        idealRange: 'Defined arch, proportional thickness',
        commonIssues: ['Overly plucked', 'Too thick', 'Low-set brows', 'Lack of arch']
      },
      {
        id: 'under_eye',
        name: 'Under Eye Area',
        description: 'Minimal dark circles, bags, or hollowing',
        idealRange: 'Smooth, tight skin with minimal shadowing',
        commonIssues: ['Dark circles', 'Bags', 'Tear trough hollowing', 'Fine lines']
      }
    ]
  },
  {
    id: 'jaw_chin',
    name: 'Jaw & Chin Definition',
    description: 'Strong jawline and chin projection indicate dimorphism and health',
    weight: 15,
    subcriteria: [
      {
        id: 'jawline_definition',
        name: 'Jawline Definition',
        description: 'Clear angle and definition along jaw',
        idealRange: '120-130° gonial angle',
        commonIssues: ['Weak jawline', 'Rounded jaw', 'Asymmetric jaw', 'Excess fat']
      },
      {
        id: 'chin_projection',
        name: 'Chin Projection',
        description: 'Forward projection and shape of chin',
        idealRange: 'Vertically aligned with facial plane',
        commonIssues: ['Recessed chin', 'Protruding chin', 'Weak chin', 'Asymmetric chin']
      }
    ]
  },
  {
    id: 'nose',
    name: 'Nose Structure',
    description: 'Nose size, shape, and proportion to other features',
    weight: 12,
    subcriteria: [
      {
        id: 'nose_size',
        name: 'Nose Size & Width',
        description: 'Proportional to face width',
        idealRange: 'Nose width = inner eye distance',
        commonIssues: ['Wide nose', 'Bulbous tip', 'Nostril asymmetry']
      },
      {
        id: 'nose_profile',
        name: 'Nose Profile',
        description: 'Side view angle and projection',
        idealRange: '95-100° nasolabial angle for women, 90-95° for men',
        commonIssues: ['Dorsal hump', 'Drooping tip', 'Upturned nose', 'Deviated septum']
      }
    ]
  },
  {
    id: 'lips_mouth',
    name: 'Lips & Mouth',
    description: 'Lip fullness, symmetry, and mouth proportion',
    weight: 10,
    subcriteria: [
      {
        id: 'lip_fullness',
        name: 'Lip Fullness',
        description: 'Volume and proportion between upper and lower lips',
        idealRange: '1:1.6 upper to lower lip ratio',
        commonIssues: ['Thin lips', 'Asymmetric lips', 'Overfilled appearance']
      },
      {
        id: 'mouth_width',
        name: 'Mouth Width',
        description: 'Proportion to facial width',
        idealRange: 'Aligns with inner iris edges',
        commonIssues: ['Narrow mouth', 'Wide mouth', 'Uneven commissures']
      }
    ]
  },
  {
    id: 'cheekbones',
    name: 'Cheekbones',
    description: 'High, defined cheekbones create facial structure',
    weight: 9,
    subcriteria: [
      {
        id: 'cheek_prominence',
        name: 'Cheekbone Prominence',
        description: 'Height and forward projection',
        idealRange: 'High and forward projection with defined contour',
        commonIssues: ['Flat cheekbones', 'Low cheekbones', 'Asymmetric projection', 'Excess fat']
      }
    ]
  },
  {
    id: 'skin_quality',
    name: 'Skin Quality',
    description: 'Clear, even-toned skin indicates health and youth',
    weight: 5,
    subcriteria: [
      {
        id: 'skin_texture',
        name: 'Skin Texture & Clarity',
        description: 'Smoothness, pore size, and blemishes',
        idealRange: 'Clear, smooth, minimal pores',
        commonIssues: ['Acne', 'Scarring', 'Large pores', 'Rough texture', 'Wrinkles']
      },
      {
        id: 'skin_tone',
        name: 'Skin Tone Evenness',
        description: 'Uniform color and minimal discoloration',
        idealRange: 'Even tone, healthy glow',
        commonIssues: ['Hyperpigmentation', 'Redness', 'Dullness', 'Dark spots']
      }
    ]
  },
  {
    id: 'hair',
    name: 'Hair',
    description: 'Hair health, density, and styling',
    weight: 3,
    subcriteria: [
      {
        id: 'hair_health',
        name: 'Hair Health & Density',
        description: 'Thickness, shine, and coverage',
        idealRange: 'Full, healthy, well-maintained',
        commonIssues: ['Thinning', 'Receding hairline', 'Poor condition', 'Unflattering style']
      }
    ]
  },
  {
    id: 'overall_harmony',
    name: 'Overall Facial Harmony',
    description: 'How well all features work together',
    weight: 2,
    subcriteria: [
      {
        id: 'feature_balance',
        name: 'Feature Balance',
        description: 'No single feature dominates; everything works together',
        idealRange: 'Balanced, harmonious appearance',
        commonIssues: ['One feature too prominent', 'Lack of cohesion']
      }
    ]
  }
];

// Sample recommendations database
export const RECOMMENDATION_DATABASE: Record<string, Recommendation[]> = {
  facial_symmetry: [
    {
      category: 'Facial Symmetry',
      priority: 'low',
      title: 'Facial Exercises for Symmetry',
      description: 'Practice facial yoga and exercises to improve muscle balance',
      expectedImpact: 'Minor improvements in symmetry over time',
      timeframe: '3-6 months',
      cost: 'free'
    },
    {
      category: 'Facial Symmetry',
      priority: 'medium',
      title: 'Orthodontic Consultation',
      description: 'Consult with orthodontist if jaw asymmetry affects bite',
      expectedImpact: 'Significant improvement in facial balance',
      timeframe: '1-2 years',
      cost: 'high'
    }
  ],
  eye_area: [
    {
      category: 'Eye Area',
      priority: 'high',
      title: 'Professional Eyebrow Shaping',
      description: 'Get eyebrows professionally shaped to frame eyes better',
      expectedImpact: 'Immediate improvement in eye area aesthetics',
      timeframe: 'Immediate',
      cost: 'low'
    },
    {
      category: 'Eye Area',
      priority: 'medium',
      title: 'Eye Cream & Sleep Optimization',
      description: 'Use quality eye cream, get 7-9 hours sleep, reduce salt intake',
      expectedImpact: 'Reduced dark circles and puffiness',
      timeframe: '2-4 weeks',
      cost: 'low'
    },
    {
      category: 'Eye Area',
      priority: 'low',
      title: 'Consider Canthopexy Consultation',
      description: 'For negative canthal tilt, consult oculoplastic surgeon',
      expectedImpact: 'Significant improvement in eye shape',
      timeframe: '3+ months including recovery',
      cost: 'high'
    }
  ],
  jaw_chin: [
    {
      category: 'Jaw & Chin',
      priority: 'high',
      title: 'Body Fat Reduction',
      description: 'Reduce body fat to 10-15% (men) or 18-22% (women) to reveal jawline',
      expectedImpact: 'Dramatic improvement in jaw definition',
      timeframe: '3-6 months',
      cost: 'free'
    },
    {
      category: 'Jaw & Chin',
      priority: 'medium',
      title: 'Mewing & Tongue Posture',
      description: 'Practice proper tongue posture against palate',
      expectedImpact: 'Potential gradual improvement in jaw position',
      timeframe: '6+ months',
      cost: 'free'
    },
    {
      category: 'Jaw & Chin',
      priority: 'low',
      title: 'Jaw Filler or Implant Consultation',
      description: 'Consult plastic surgeon for jaw augmentation options',
      expectedImpact: 'Immediate, significant improvement',
      timeframe: '1-2 months including recovery',
      cost: 'high'
    }
  ],
  skin_quality: [
    {
      category: 'Skin Quality',
      priority: 'high',
      title: 'Establish Skincare Routine',
      description: 'Daily cleanser, moisturizer, SPF 30+, retinol at night',
      expectedImpact: 'Significant improvement in skin texture and tone',
      timeframe: '4-8 weeks',
      cost: 'low'
    },
    {
      category: 'Skin Quality',
      priority: 'high',
      title: 'Dermatologist Consultation',
      description: 'Address acne, scarring, or specific skin concerns',
      expectedImpact: 'Targeted treatment for skin issues',
      timeframe: '2-6 months',
      cost: 'medium'
    },
    {
      category: 'Skin Quality',
      priority: 'medium',
      title: 'Chemical Peel or Microneedling',
      description: 'Professional treatments for texture and tone',
      expectedImpact: 'Improved skin smoothness and clarity',
      timeframe: '1-3 months',
      cost: 'medium'
    }
  ],
  hair: [
    {
      category: 'Hair',
      priority: 'high',
      title: 'Modern Haircut Consultation',
      description: 'Get a haircut that suits your face shape from a skilled stylist',
      expectedImpact: 'Immediate improvement in overall appearance',
      timeframe: 'Immediate',
      cost: 'low'
    },
    {
      category: 'Hair',
      priority: 'medium',
      title: 'Hair Health Optimization',
      description: 'Quality shampoo/conditioner, avoid heat damage, consider supplements',
      expectedImpact: 'Healthier, fuller-looking hair',
      timeframe: '2-3 months',
      cost: 'low'
    }
  ],
  nose: [
    {
      category: 'Nose',
      priority: 'low',
      title: 'Contouring Techniques',
      description: 'Learn makeup contouring to minimize nose appearance',
      expectedImpact: 'Temporary visual improvement',
      timeframe: 'Immediate',
      cost: 'low'
    },
    {
      category: 'Nose',
      priority: 'low',
      title: 'Rhinoplasty Consultation',
      description: 'If nose significantly affects facial harmony, consult surgeon',
      expectedImpact: 'Major improvement in facial balance',
      timeframe: '6+ months including recovery',
      cost: 'high'
    }
  ],
  lips_mouth: [
    {
      category: 'Lips',
      priority: 'high',
      title: 'Lip Care Routine',
      description: 'Exfoliate, moisturize, use SPF lip balm',
      expectedImpact: 'Healthier, more attractive lips',
      timeframe: '1-2 weeks',
      cost: 'free'
    },
    {
      category: 'Lips',
      priority: 'medium',
      title: 'Lip Filler Consultation',
      description: 'For thin lips, consult experienced injector for subtle enhancement',
      expectedImpact: 'Improved lip proportion and fullness',
      timeframe: 'Immediate',
      cost: 'medium'
    }
  ],
  cheekbones: [
    {
      category: 'Cheekbones',
      priority: 'high',
      title: 'Body Fat Reduction',
      description: 'Lower body fat reveals natural cheekbone structure',
      expectedImpact: 'More defined facial structure',
      timeframe: '3-6 months',
      cost: 'free'
    },
    {
      category: 'Cheekbones',
      priority: 'low',
      title: 'Cheek Filler or Implants',
      description: 'Consult injector or surgeon for cheekbone enhancement',
      expectedImpact: 'Dramatic improvement in facial structure',
      timeframe: 'Immediate to 2 months',
      cost: 'medium'
    }
  ]
};

// Mock analysis function (will be replaced with actual image analysis)
export function generateMockAnalysis(): AnalysisResult {
  const categoryScores: CategoryScore[] = EVALUATION_CATEGORIES.map(cat => ({
    categoryId: cat.id,
    score: Math.floor(Math.random() * 30) + 60, // Random score between 60-90
    feedback: `Your ${cat.name.toLowerCase()} shows ${Math.random() > 0.5 ? 'good' : 'decent'} characteristics with room for optimization.`
  }));

  const overallScore = Math.round(
    categoryScores.reduce((sum, cs) => {
      const category = EVALUATION_CATEGORIES.find(c => c.id === cs.categoryId);
      return sum + (cs.score * (category?.weight || 0));
    }, 0) / 100
  );

  const strengths = categoryScores
    .filter(cs => cs.score >= 80)
    .map(cs => EVALUATION_CATEGORIES.find(c => c.id === cs.categoryId)?.name || '')
    .filter(Boolean);

  // Generate recommendations based on lower-scoring categories
  const recommendations: Recommendation[] = [];
  categoryScores
    .filter(cs => cs.score < 75)
    .forEach(cs => {
      const recs = RECOMMENDATION_DATABASE[cs.categoryId] || [];
      recommendations.push(...recs.slice(0, 2)); // Add top 2 recommendations
    });

  return {
    overallScore,
    categoryScores,
    strengths,
    recommendations: recommendations.slice(0, 8), // Limit to 8 recommendations
    symmetryScore: Math.floor(Math.random() * 20) + 75 // 75-95
  };
}
