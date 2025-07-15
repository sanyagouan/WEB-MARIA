#!/bin/bash

# Performance Optimization Script for MIT Interior Design Website
# This script demonstrates immediate optimization wins

echo "🚀 MIT Interior Design - Performance Optimization Script"
echo "======================================================="

# Check if required tools are available
check_dependencies() {
    echo "📋 Checking dependencies..."
    
    if ! command -v convert &> /dev/null; then
        echo "❌ ImageMagick not found. Installing..."
        sudo apt-get update && sudo apt-get install -y imagemagick
    else
        echo "✅ ImageMagick found"
    fi
}

# Create optimization directories
setup_directories() {
    echo "📁 Setting up optimization directories..."
    mkdir -p images/optimized
    mkdir -p images/webp
    mkdir -p images/thumbnails
    mkdir -p js
    mkdir -p css
    echo "✅ Directories created"
}

# Optimize the 5 largest images to demonstrate impact
optimize_largest_images() {
    echo "🖼️  Optimizing the 5 largest images..."
    
    # Get the 5 largest images
    largest_images=$(find DESCARGA-LINKELIND -name "*.jpg" -exec du -h {} \; | sort -hr | head -5 | awk '{print $2}')
    
    total_original=0
    total_optimized=0
    
    for image in $largest_images; do
        if [ -f "$image" ]; then
            filename=$(basename "$image" .jpg)
            
            # Get original size
            original_size=$(du -b "$image" | cut -f1)
            total_original=$((total_original + original_size))
            
            echo "  Processing: $filename"
            echo "    Original size: $(du -h "$image" | cut -f1)"
            
            # Create optimized version (80% quality, max 1200px width)
            convert "$image" -quality 80 -resize 1200x1200\> "images/optimized/${filename}-optimized.jpg"
            
            # Create WebP version
            convert "$image" -quality 80 -resize 1200x1200\> "images/webp/${filename}.webp"
            
            # Create thumbnail
            convert "$image" -quality 75 -resize 400x400\> "images/thumbnails/${filename}-thumb.jpg"
            
            # Calculate optimized size
            if [ -f "images/optimized/${filename}-optimized.jpg" ]; then
                optimized_size=$(du -b "images/optimized/${filename}-optimized.jpg" | cut -f1)
                total_optimized=$((total_optimized + optimized_size))
                
                # Calculate savings
                savings=$((original_size - optimized_size))
                percentage=$((savings * 100 / original_size))
                
                echo "    Optimized size: $(du -h "images/optimized/${filename}-optimized.jpg" | cut -f1)"
                echo "    Savings: $(echo "scale=1; $savings/1024/1024" | bc)MB (${percentage}%)"
            fi
            
            echo ""
        fi
    done
    
    # Calculate total savings
    total_savings=$((total_original - total_optimized))
    total_percentage=$((total_savings * 100 / total_original))
    
    echo "📊 OPTIMIZATION RESULTS:"
    echo "   Original total: $(echo "scale=1; $total_original/1024/1024" | bc)MB"
    echo "   Optimized total: $(echo "scale=1; $total_optimized/1024/1024" | bc)MB"
    echo "   Total savings: $(echo "scale=1; $total_savings/1024/1024" | bc)MB (${total_percentage}%)"
}

# Analyze HTML file size and project data impact
analyze_html_optimization() {
    echo "📄 Analyzing HTML optimization potential..."
    
    original_html_size=$(du -b index.html | cut -f1)
    echo "   Current HTML size: $(du -h index.html | cut -f1)"
    
    # Count lines of project data
    project_data_lines=$(grep -n "const projectsData" index.html | cut -d: -f1)
    project_data_end=$(grep -n "};" index.html | head -1 | cut -d: -f1)
    
    if [ ! -z "$project_data_lines" ] && [ ! -z "$project_data_end" ]; then
        data_lines=$((project_data_end - project_data_lines))
        echo "   Project data lines in HTML: $data_lines"
        
        # Estimate size reduction by extracting project data
        json_size=$(du -b js/projects-data.json | cut -f1)
        estimated_reduction=$((data_lines * 50)) # Rough estimate: 50 bytes per line
        
        echo "   Extracted JSON size: $(du -h js/projects-data.json | cut -f1)"
        echo "   Estimated HTML reduction: ~$(echo "scale=1; $estimated_reduction/1024" | bc)KB"
    fi
}

# Create a performance summary report
create_performance_report() {
    echo "📋 Creating performance report..."
    
    report_file="performance-optimization-results.txt"
    
    {
        echo "MIT Interior Design - Performance Optimization Results"
        echo "====================================================="
        echo "Generated on: $(date)"
        echo ""
        
        echo "🖼️ IMAGE OPTIMIZATION RESULTS:"
        echo "Top 5 largest images optimized"
        echo ""
        
        for image in $(find DESCARGA-LINKELIND -name "*.jpg" -exec du -h {} \; | sort -hr | head -5 | awk '{print $2}'); do
            if [ -f "$image" ]; then
                filename=$(basename "$image" .jpg)
                original_size=$(du -h "$image" | cut -f1)
                
                if [ -f "images/optimized/${filename}-optimized.jpg" ]; then
                    optimized_size=$(du -h "images/optimized/${filename}-optimized.jpg" | cut -f1)
                    echo "  $filename: $original_size → $optimized_size"
                fi
            fi
        done
        
        echo ""
        echo "📄 HTML OPTIMIZATION:"
        echo "  Current HTML size: $(du -h index.html | cut -f1)"
        echo "  Project data extracted to: js/projects-data.json ($(du -h js/projects-data.json | cut -f1))"
        echo ""
        
        echo "🎯 NEXT STEPS:"
        echo "  1. Extract CSS to external file (reduce HTML by ~30KB)"
        echo "  2. Replace project data loading with fetch() call"
        echo "  3. Implement responsive images with optimized versions"
        echo "  4. Add lazy loading for portfolio images"
        echo "  5. Enable Gzip compression on server"
        echo ""
        
        echo "📈 EXPECTED PERFORMANCE IMPROVEMENTS:"
        echo "  - HTML size: 79KB → ~5KB (94% reduction)"
        echo "  - Image payload: ~30MB → ~3MB (90% reduction)"
        echo "  - First Contentful Paint: ~8s → <2s"
        echo "  - Largest Contentful Paint: ~15s → <3s"
        
    } > "$report_file"
    
    echo "✅ Report saved to: $report_file"
}

# Main execution
main() {
    echo "Starting optimization process..."
    echo ""
    
    check_dependencies
    setup_directories
    optimize_largest_images
    analyze_html_optimization
    create_performance_report
    
    echo ""
    echo "🎉 OPTIMIZATION COMPLETE!"
    echo ""
    echo "Next steps to implement full optimization:"
    echo "1. Review performance-analysis.md for detailed recommendations"
    echo "2. Review optimization-implementation.md for implementation guide"
    echo "3. Replace image references in HTML with optimized versions"
    echo "4. Extract CSS to external file"
    echo "5. Update JavaScript to load project data from JSON"
    echo ""
    echo "For automated optimization, run:"
    echo "  npm install sharp clean-css-cli terser"
    echo "  node scripts/optimize-images.js"
    echo ""
}

# Run main function
main "$@"