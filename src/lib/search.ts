// ========================================
// 검색 유틸리티
// 퍼지 매칭 + 동의어 + 오타 교정
// ========================================

// 동의어 매핑
export const synonyms: Record<string, string[]> = {
    '코트': ['자켓', '아우터', '외투', '겨울옷'],
    '상의': ['셔츠', '블라우스', '티셔츠', '맨투맨', '후드티'],
    '하의': ['바지', '팬츠', '슬랙스', '청바지', '데님'],
    '원피스': ['드레스', '롱드레스', '미니드레스'],
    '가방': ['백', '핸드백', '숄더백', '토트백', '크로스백'],
    '니트': ['스웨터', '가디건', '풀오버'],
    '향수': ['퍼퓸', '오드퍼퓸', '오드뚜왈렛'],
    '이어링': ['귀걸이', '귀고리', '피어싱'],
    '스웨터': ['니트', '가디건'],
};

// 자주 발생하는 오타 교정
export const typoCorrections: Record<string, string> = {
    '코드': '코트',
    '코틔': '코트',
    '닛트': '니트',
    '나트': '니트',
    '가반': '가방',
    '까방': '가방',
    '스웨타': '스웨터',
    '귀거리': '귀걸이',
    '향스': '향수',
    '블랑우스': '블라우스',
    '슬렉스': '슬랙스',
};

/**
 * 오타 교정
 */
export function correctTypo(query: string): string {
    const lowerQuery = query.toLowerCase();
    return typoCorrections[lowerQuery] || query;
}

/**
 * 동의어 확장
 * 검색어에 해당하는 동의어들을 반환
 */
export function expandSynonyms(query: string): string[] {
    const lowerQuery = query.toLowerCase();
    const result: string[] = [query];

    // 직접 매칭
    if (synonyms[query]) {
        result.push(...synonyms[query]);
    }

    // 역방향 매칭 (동의어 → 원래 단어)
    for (const [key, values] of Object.entries(synonyms)) {
        if (values.some(v => v.includes(lowerQuery) || lowerQuery.includes(v))) {
            result.push(key);
            result.push(...values);
        }
    }

    return [...new Set(result)]; // 중복 제거
}

/**
 * 간단한 퍼지 매칭 (레벤슈타인 거리 기반)
 * 문자열 유사도 계산
 */
export function fuzzyMatch(str1: string, str2: string): number {
    const s1 = str1.toLowerCase();
    const s2 = str2.toLowerCase();

    // 완전 일치
    if (s1 === s2) return 1;

    // 포함 관계
    if (s1.includes(s2) || s2.includes(s1)) return 0.9;

    // 레벤슈타인 거리 계산
    const matrix: number[][] = [];
    for (let i = 0; i <= s1.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= s2.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= s1.length; i++) {
        for (let j = 1; j <= s2.length; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1, // 교체
                    matrix[i][j - 1] + 1,     // 삽입
                    matrix[i - 1][j] + 1      // 삭제
                );
            }
        }
    }

    const distance = matrix[s1.length][s2.length];
    const maxLength = Math.max(s1.length, s2.length);

    return 1 - distance / maxLength;
}

/**
 * 고급 검색 함수
 * 오타 교정 + 동의어 확장 + 퍼지 매칭
 */
export function advancedSearch<T extends { name: string; tags?: string[]; category?: string }>(
    items: T[],
    query: string,
    threshold: number = 0.5
): { item: T; score: number }[] {
    if (!query.trim()) return items.map(item => ({ item, score: 1 }));

    // 오타 교정
    const correctedQuery = correctTypo(query);

    // 동의어 확장
    const expandedQueries = expandSynonyms(correctedQuery);

    const results: { item: T; score: number }[] = [];

    for (const item of items) {
        let maxScore = 0;

        for (const q of expandedQueries) {
            // 상품명 매칭
            const nameScore = fuzzyMatch(item.name, q);
            maxScore = Math.max(maxScore, nameScore);

            // 카테고리 매칭
            if (item.category) {
                const categoryScore = fuzzyMatch(item.category, q) * 0.8;
                maxScore = Math.max(maxScore, categoryScore);
            }

            // 태그 매칭
            if (item.tags) {
                for (const tag of item.tags) {
                    const tagScore = fuzzyMatch(tag, q) * 0.9;
                    maxScore = Math.max(maxScore, tagScore);
                }
            }
        }

        if (maxScore >= threshold) {
            results.push({ item, score: maxScore });
        }
    }

    // 점수순 정렬
    return results.sort((a, b) => b.score - a.score);
}

/**
 * 추천 검색어 생성
 * 검색 결과가 없을 때 인기 검색어 제안
 */
export const popularSearches = [
    '캐시미어 코트',
    '니트 스웨터',
    '레더백',
    '슬랙스',
    '골드 이어링',
    '향수',
];

export function getSuggestions(query: string): string[] {
    const corrected = correctTypo(query);
    const synonymList = expandSynonyms(corrected);

    // 인기 검색어 중 관련 있는 것 추천
    const suggestions = popularSearches.filter(s =>
        synonymList.some(syn =>
            fuzzyMatch(s, syn) > 0.3
        )
    );

    return suggestions.length > 0 ? suggestions : popularSearches.slice(0, 3);
}
