function safeUrl(raw) {
    try {
        var parsed = new URL(raw);
        return parsed.protocol === 'https:' ? parsed.href : null;
    } catch (e) {
        return null;
    }
}


function loadData(event) {
    event.preventDefault();

    var $wikiElem = document.getElementById('wikipedia-links');
    var $nytHeaderElem = document.getElementById('nytimes-header');
    var $nytElem = document.getElementById('nytimes-articles');
    var $greeting =  document.getElementById('greeting');

    // clear out old data before new request
    $wikiElem.textContent = "";
    $nytElem.textContent = "";

    // load streetview

    // YOUR CODE GOES HERE!
    var streetStr = document.getElementById('street').value;
    var cityStr =  document.getElementById('city').value;
    var address = streetStr + ', ' + cityStr;

    $greeting.textContent = 'So, you want to live at ' + address + '?';
    var streetviewUrl = 'https://maps.googleapis.com/maps/api/streetview?size=600x400&location=' + encodeURIComponent(address);
    // My NYTime AJAX request
    const img = document.createElement('img');
    img.className = 'bgimg';
    img.alt = '';
    img.addEventListener('error', function () { img.remove(); });
    img.src = streetviewUrl;
    document.body.append(img);
    var nytimesUrl = "https://api.nytimes.com/svc/search/v2/articlesearch.json";
    nytimesUrl += '?' + new URLSearchParams({
       'api-key': "",
      'q': cityStr,
      'sort': "newest" 
    });

    fetch(nytimesUrl, { signal: AbortSignal.timeout(8000) })
    .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
    })
    .then(function (data) {
        // body...

        $nytHeaderElem.textContent = 'New York Times Articles About ' + cityStr;
        
        // getting the values of docs array
       const articles = data.response.docs;

        // looping over each value in the array
        for (var i = 0; i < articles.length; i++) {
            var article = articles[i];
            const link = document.createElement('a');
            const href = safeUrl(article.web_url);
            if (href) link.href = href;
            link.textContent = article.headline.main;

            const para = document.createElement('p');
            para.textContent = article.snippet;

            const li = document.createElement('li');
            li.className = 'article';
            li.append(link, para);
            $nytElem.append(li);
            };
        
        })
    .catch(function () {
        // body...
        $nytHeaderElem.textContent = "New York Times Articles Could Not Be Loaded";
    });

    // Wikimedia AJAX requests
    const wikiUrl = 'https://en.wikipedia.org/w/api.php?' + new URLSearchParams({
        action: 'opensearch',
        search: cityStr,
        format: 'json',
        origin: '*'
    });

    fetch(wikiUrl, { signal: AbortSignal.timeout(8000) })
        .then(function (response) {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.json();
        })
        .then(function (data) {
            var titles = data[1];
            var urls = data[3];
            for (var i = 0; i < titles.length; i++) {
                const link = document.createElement('a');
                const href = safeUrl(urls[i]);
                if (href) link.href = href;
                link.textContent = titles[i];

                const li = document.createElement('li');
                li.append(link);
                $wikiElem.append(li);
            }
        })
        .catch(function () {
            $wikiElem.textContent = 'Failed to get Wikipedia resources';
        });

};

document.getElementById('form-container').addEventListener('submit', loadData);
