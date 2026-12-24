// P/Filters · M/Filters · 검색과 조건
import Button from "../ui/Button";
import Choice from "../ui/Choice";
import Field from "../ui/Field";
import styles from "./Filters.module.css";

// 검색어와 고른 조건은 부모가 갖고, 누르면 부모가 준 함수를 부른다
export default function Filters({value, onChange, region, entry, onOpenFilters, onRegion, onEntry, onApply, onReset}) {
    // 검색칸에서 엔터를 칠 때
    function handleSubmit(e) {
        // 새로고침을 막는다
        e.preventDefault();
        // [조건 적용]을 누른 것과 똑같이, 부모가 준 함수를 부른다
        onApply();
    }

    return (
        <form className={styles.filters} aria-label="검색과 조건" onSubmit={handleSubmit}>
            <Field
                className={styles.search}
                label="행사명 또는 지점"
                type="search"
                placeholder="별빛 마켓, 서울숲점"
                value={value}
                onChange={onChange}
            />

            {/* 모바일에서만 보인다. 누르면 필터 창을 연다 */}
            <Choice className={styles.open_filter} onClick={onOpenFilters}>
                필터
            </Choice>

            <div className={styles.selects}>
                <div className={styles.group}>
                    <p className={styles.label}>지역</p>
                    <Choice className={styles.region} onClick={onRegion}>
                        {region}
                    </Choice>
                </div>
                <div className={styles.group}>
                    <p className={styles.label}>입장 방식</p>
                    <Choice className={styles.entry} onClick={onEntry}>
                        {entry}
                    </Choice>
                </div>
            </div>

            <Button className={styles.apply} onClick={onApply}>
                조건 적용
            </Button>

            <button type="button" className={styles.reset} onClick={onReset}>
                초기화
            </button>
        </form>
    );
}
